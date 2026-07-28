const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // ── Admin User ─────────────────────────────────────────────
  const passwordHash = await bcrypt.hash('admin123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@medcare.so' },
    update: { passwordHash },
    create: {
      userId: 'U-001',
      name: 'Omar Abdi',
      email: 'admin@medcare.so',
      role: 'Admin',
      status: 'Active',
      passwordHash,
      lastLogin: new Date().toISOString().split('T')[0]
    }
  });
  console.log('✅ Admin user:', admin.email);

  // ── Sample Patients ────────────────────────────────────────
  const patients = [
    { patientId: 'P-001', name: 'Faarax Cali', email: 'faarax@example.so', age: 34, gender: 'Male', department: 'Cardiology', doctor: 'Dr. Axmed', status: 'Active', color: '#1a73e8', avatar: 'FC', lastVisit: '2026-06-20' },
    { patientId: 'P-002', name: 'Hani Yuusuf', email: 'hani@example.so', age: 28, gender: 'Female', department: 'Neurology', doctor: 'Dr. Caasha', status: 'Active', color: '#7c3aed', avatar: 'HY', lastVisit: '2026-06-22' },
    { patientId: 'P-003', name: 'Yuusuf Xasan', email: 'yuusuf@example.so', age: 45, gender: 'Male', department: 'Orthopedics', doctor: 'Dr. Maxamed', status: 'Inactive', color: '#d97706', avatar: 'YX', lastVisit: '2026-06-18' },
    { patientId: 'P-004', name: 'Sahra Warsame', email: 'sahra@example.so', age: 31, gender: 'Female', department: 'Pediatrics', doctor: 'Dr. Caasha', status: 'Active', color: '#16a34a', avatar: 'SW', lastVisit: '2026-06-25' },
  ];

  for (const p of patients) {
    await prisma.patient.upsert({
      where: { patientId: p.patientId },
      update: {},
      create: p
    });
  }
  console.log(`✅ ${patients.length} patients seeded`);

  // ── Sample Appointments ────────────────────────────────────
  const appointments = [
    { appId: 'A-001', patient: 'Faarax Cali', patientId: 'P-001', doctor: 'Dr. Axmed', date: '2026-06-28', time: '09:00', type: 'Checkup', status: 'Confirmed' },
    { appId: 'A-002', patient: 'Hani Yuusuf', patientId: 'P-002', doctor: 'Dr. Caasha', date: '2026-06-28', time: '10:30', type: 'Consultation', status: 'Pending' },
    { appId: 'A-003', patient: 'Sahra Warsame', patientId: 'P-004', doctor: 'Dr. Caasha', date: '2026-06-29', time: '14:00', type: 'Follow-up', status: 'Confirmed' },
  ];

  for (const a of appointments) {
    await prisma.appointment.upsert({
      where: { appId: a.appId },
      update: {},
      create: a
    });
  }
  console.log(`✅ ${appointments.length} appointments seeded`);

  // ── Sample Billing ─────────────────────────────────────────
  const bills = [
    { invoiceId: 'INV-001', patient: 'Faarax Cali', patientId: 'P-001', amount: 250.00, date: '2026-06-20', status: 'Paid' },
    { invoiceId: 'INV-002', patient: 'Hani Yuusuf', patientId: 'P-002', amount: 180.00, date: '2026-06-22', status: 'Partial' },
    { invoiceId: 'INV-003', patient: 'Sahra Warsame', patientId: 'P-004', amount: 95.00, date: '2026-06-25', status: 'Pending' },
  ];

  for (const b of bills) {
    await prisma.billing.upsert({
      where: { invoiceId: b.invoiceId },
      update: {},
      create: b
    });
  }
  console.log(`✅ ${bills.length} billing records seeded`);

  // ── Sample Prescriptions ───────────────────────────────────
  const prescriptions = [
    { rxId: 'RX-1001', patient: 'Faarax Cali', patientId: 'P-001', doctor: 'Dr. Axmed', date: '2026-06-20', medications: 'Aspirin 100mg, Metoprolol 50mg' },
    { rxId: 'RX-1002', patient: 'Hani Yuusuf', patientId: 'P-002', doctor: 'Dr. Caasha', date: '2026-06-22', medications: 'Ibuprofen 400mg' },
  ];

  for (const rx of prescriptions) {
    await prisma.prescription.upsert({
      where: { rxId: rx.rxId },
      update: {},
      create: rx
    });
  }
  console.log(`✅ ${prescriptions.length} prescriptions seeded`);

  console.log('\n🎉 Database seeded successfully!');
  console.log('📧 Admin login: admin@medcare.so');
  console.log('🔑 Password:    admin123');
}

main()
  .catch(e => { console.error('❌ Seed failed:', e); process.exit(1); })
  .finally(() => prisma.$disconnect());
