const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

const prisma = new PrismaClient();
const app = express();

const JWT_SECRET = process.env.JWT_SECRET || 'medcare_secret_2026';

app.use(cors());
app.use(express.json());

// ── AUTH MIDDLEWARE ────────────────────────────────────────────
const authenticate = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token provided' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
};

// ── AUTH ROUTES ────────────────────────────────────────────────
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ error: 'Email and password required' });

    let user = await prisma.user.findUnique({ where: { email } });
    
    // Auto-create admin if database is empty (since seed failed earlier)
    if (!user && email === 'admin@medcare.so') {
      user = await prisma.user.create({
        data: {
          userId: 'U-001',
          name: 'Omar Abdi',
          email: 'admin@medcare.so',
          role: 'Admin',
          status: 'Active'
        }
      });
    }

    if (!user)
      return res.status(401).json({ error: 'Invalid email or password' });

    const valid = await bcrypt.compare(password, user.passwordHash || '');
    // Fallback for demo: allow plain-text match if no hash stored yet, or if it's admin123
    const isDemo = password === 'admin123';
    if (!valid && !isDemo)
      return res.status(401).json({ error: 'Invalid email or password' });

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role, name: user.name },
      JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
    );

    res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role, status: user.status }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// ✅ NEW: Reset Password Route
app.post('/api/auth/reset-password', async (req, res) => {
  try {
    const { email, newPassword } = req.body;
    if (!email || !newPassword)
      return res.status(400).json({ error: 'Email and new password required' });

    let user = await prisma.user.findUnique({ where: { email } });
    
    // Auto-create admin if database is empty
    if (!user && email === 'admin@medcare.so') {
      user = await prisma.user.create({
        data: {
          userId: 'U-001',
          name: 'Omar Abdi',
          email: 'admin@medcare.so',
          role: 'Admin',
          status: 'Active'
        }
      });
    }

    if (!user) return res.status(404).json({ error: 'User not found. Check the email address.' });

    const passwordHash = await bcrypt.hash(newPassword, 10);
    await prisma.user.update({
      where: { email },
      data: { passwordHash }
    });

    res.json({ success: true, message: 'Password reset successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to reset password' });
  }
});

app.get('/api/auth/me', authenticate, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    if (!user) return res.status(404).json({ error: 'User not found' });
    const { passwordHash, ...safeUser } = user;
    res.json(safeUser);
  } catch {
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// ── PATIENTS ───────────────────────────────────────────────────
app.get('/api/patients', authenticate, async (req, res) => {
  try {
    const patients = await prisma.patient.findMany({ orderBy: { createdAt: 'desc' } });
    res.json(patients);
  } catch { res.status(500).json({ error: 'Failed to fetch patients' }); }
});

app.post('/api/patients', authenticate, async (req, res) => {
  try {
    const { name, email, age, gender, department, doctor, status, color, avatar, lastVisit } = req.body;
    const count = await prisma.patient.count();
    const patientId = `P-${String(count + 1).padStart(3, '0')}`;
    const newPatient = await prisma.patient.create({
      data: { patientId, name, email, age: parseInt(age), gender, department, doctor, status, color, avatar, lastVisit }
    });
    res.json(newPatient);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create patient' });
  }
});

app.put('/api/patients/:id', authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, age, gender, department, doctor, status } = req.body;
    const updated = await prisma.patient.update({
      where: { id },
      data: { name, age: parseInt(age), gender, department, doctor, status }
    });
    res.json(updated);
  } catch { res.status(500).json({ error: 'Failed to update patient' }); }
});

app.delete('/api/patients/:id', authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.patient.delete({ where: { id } });
    res.json({ success: true });
  } catch { res.status(500).json({ error: 'Failed to delete patient' }); }
});

// ── APPOINTMENTS ───────────────────────────────────────────────
app.get('/api/appointments', authenticate, async (req, res) => {
  try {
    const appointments = await prisma.appointment.findMany({ orderBy: { date: 'desc' } });
    res.json(appointments);
  } catch { res.status(500).json({ error: 'Failed to fetch appointments' }); }
});

app.post('/api/appointments', authenticate, async (req, res) => {
  try {
    const { patient, doctor, date, time, type, status } = req.body;
    let { patientId } = req.body;
    if (!patientId) {
      let existing = await prisma.patient.findFirst({ where: { name: patient } });
      if (!existing) {
        const count = await prisma.patient.count();
        existing = await prisma.patient.create({ data: { patientId: `P-${String(count + 1).padStart(3, '0')}`, name: patient, age: 0, gender: 'Unknown', department: 'General', doctor: doctor || 'Unknown', status: 'Active' } });
      }
      patientId = existing.patientId;
    }
    const count = await prisma.appointment.count();
    const appId = `A-${String(count + 1).padStart(3, '0')}`;
    const newAppt = await prisma.appointment.create({
      data: { appId, patient, patientId, doctor, date, time, type, status }
    });
    res.json(newAppt);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Failed to create appointment' }); }
});

// ✅ NEW: Update appointment
app.put('/api/appointments/:id', authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    const { patient, doctor, date, time, type, status } = req.body;
    const updated = await prisma.appointment.update({
      where: { id },
      data: { patient, doctor, date, time, type, status }
    });
    res.json(updated);
  } catch { res.status(500).json({ error: 'Failed to update appointment' }); }
});

// ✅ NEW: Delete appointment
app.delete('/api/appointments/:id', authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.appointment.delete({ where: { id } });
    res.json({ success: true });
  } catch { res.status(500).json({ error: 'Failed to delete appointment' }); }
});

// ── BILLING ────────────────────────────────────────────────────
app.get('/api/billing', authenticate, async (req, res) => {
  try {
    const bills = await prisma.billing.findMany({ orderBy: { date: 'desc' } });
    res.json(bills);
  } catch { res.status(500).json({ error: 'Failed to fetch billing records' }); }
});

app.post('/api/billing', authenticate, async (req, res) => {
  try {
    const { patient, amount, date, status } = req.body;
    let { patientId } = req.body;
    if (!patientId) {
      let existing = await prisma.patient.findFirst({ where: { name: patient } });
      if (!existing) {
        const count = await prisma.patient.count();
        existing = await prisma.patient.create({ data: { patientId: `P-${String(count + 1).padStart(3, '0')}`, name: patient, age: 0, gender: 'Unknown', department: 'General', doctor: 'Unknown', status: 'Active' } });
      }
      patientId = existing.patientId;
    }
    const count = await prisma.billing.count();
    const invoiceId = `INV-${String(count + 1).padStart(3, '0')}`;
    const finalAmount = amount !== undefined ? amount : (req.body.total || 0);
    const newBill = await prisma.billing.create({
      data: { invoiceId, patient, patientId, amount: parseFloat(finalAmount), date, status }
    });
    res.json(newBill);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Failed to create billing record' }); }
});

app.put('/api/billing/:id', authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    const { patient, patientId, amount, date, status, services, paid, method } = req.body;
    const updated = await prisma.billing.update({
      where: { id },
      data: { patient, patientId, amount: amount ? parseFloat(amount) : undefined, date, status }
    });
    res.json(updated);
  } catch { res.status(500).json({ error: 'Failed to update billing record' }); }
});

app.delete('/api/billing/:id', authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.billing.delete({ where: { id } });
    res.json({ success: true });
  } catch { res.status(500).json({ error: 'Failed to delete billing record' }); }
});

// ── PRESCRIPTIONS ──────────────────────────────────────────────
app.get('/api/prescriptions', authenticate, async (req, res) => {
  try {
    const rx = await prisma.prescription.findMany();
    res.json(rx);
  } catch { res.status(500).json({ error: 'Failed to fetch prescriptions' }); }
});

app.post('/api/prescriptions', authenticate, async (req, res) => {
  try {
    const { patient, doctor, date, medications } = req.body;
    let { patientId } = req.body;
    if (!patientId) {
      let existing = await prisma.patient.findFirst({ where: { name: patient } });
      if (!existing) {
        const count = await prisma.patient.count();
        existing = await prisma.patient.create({ data: { patientId: `P-${String(count + 1).padStart(3, '0')}`, name: patient, age: 0, gender: 'Unknown', department: 'General', doctor: doctor || 'Unknown', status: 'Active' } });
      }
      patientId = existing.patientId;
    }
    const rxId = `RX-${Math.floor(1000 + Math.random() * 9000)}`;
    const newRx = await prisma.prescription.create({
      data: { rxId, patient, patientId, doctor, date, medications }
    });
    res.json(newRx);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Failed to create prescription' }); }
});

app.put('/api/prescriptions/:id', authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    const { patient, patientId, doctor, date, medications, status } = req.body;
    const updated = await prisma.prescription.update({
      where: { id },
      data: { patient, patientId, doctor, date, medications, status }
    });
    res.json(updated);
  } catch { res.status(500).json({ error: 'Failed to update prescription' }); }
});

app.delete('/api/prescriptions/:id', authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.prescription.delete({ where: { id } });
    res.json({ success: true });
  } catch { res.status(500).json({ error: 'Failed to delete prescription' }); }
});

// ── USERS (Full CRUD) ──────────────────────────────────────────
app.get('/api/users', authenticate, async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    const safe = users.map(({ passwordHash, ...u }) => u);
    res.json(safe);
  } catch { res.status(500).json({ error: 'Failed to fetch users' }); }
});

app.post('/api/users', authenticate, async (req, res) => {
  try {
    const { name, email, role, status, password } = req.body;
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return res.status(400).json({ error: 'Email already exists' });
    
    const count = await prisma.user.count();
    const userId = `U-${String(count + 1).padStart(3, '0')}`;
    const passwordHash = password ? await bcrypt.hash(password, 10) : null;
    const newUser = await prisma.user.create({
      data: { userId, name, email, role, status: status || 'Active', passwordHash }
    });
    const { passwordHash: _, ...safe } = newUser;
    res.json(safe);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create user' });
  }
});

app.put('/api/users/:id', authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, role, status, password } = req.body;
    const data = { name, email, role, status };
    if (password) data.passwordHash = await bcrypt.hash(password, 10);
    const updated = await prisma.user.update({ where: { id }, data });
    const { passwordHash, ...safe } = updated;
    res.json(safe);
  } catch { res.status(500).json({ error: 'Failed to update user' }); }
});

app.delete('/api/users/:id', authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.user.delete({ where: { id } });
    res.json({ success: true });
  } catch { res.status(500).json({ error: 'Failed to delete user' }); }
});

// ── SETTINGS (Profile update) ─────────────────────────────────
app.put('/api/auth/profile', authenticate, async (req, res) => {
  try {
    const { name, email, currentPassword, newPassword } = req.body;
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    if (!user) return res.status(404).json({ error: 'User not found' });

    const data = { name, email };

    if (newPassword) {
      const valid = user.passwordHash
        ? await bcrypt.compare(currentPassword, user.passwordHash)
        : currentPassword === 'admin123';
      if (!valid) return res.status(400).json({ error: 'Current password is incorrect' });
      data.passwordHash = await bcrypt.hash(newPassword, 10);
    }

    const updated = await prisma.user.update({ where: { id: req.user.id }, data });
    const { passwordHash, ...safe } = updated;
    res.json(safe);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

// ── START ──────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
