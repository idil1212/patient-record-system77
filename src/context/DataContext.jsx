import React, { createContext, useState, useContext, useEffect } from 'react';
import { patientService }     from '../services/patientService';
import { appointmentService } from '../services/appointmentService';
import { billingService }     from '../services/billingService';
import { prescriptionService } from '../services/prescriptionService';
import { userService }        from '../services/userService';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [patients, setPatients]         = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [billing, setBilling]           = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [users, setUsers]               = useState([]);
  const [loading, setLoading]           = useState(true);
  const [error, setError]               = useState(null);

  // ── Initial load ─────────────────────────────────────────────
  const fetchAll = async () => {
    try {
      setLoading(true);
      setError(null);
      const [pts, appts, bills, rxs, usrs] = await Promise.all([
        patientService.getAll(),
        appointmentService.getAll(),
        billingService.getAll(),
        prescriptionService.getAll(),
        userService.getAll()
      ]);
      setPatients(Array.isArray(pts) ? pts : []);
      setAppointments(Array.isArray(appts) ? appts : []);
      setBilling(Array.isArray(bills) ? bills : []);
      setPrescriptions(Array.isArray(rxs) ? rxs : []);
      setUsers(Array.isArray(usrs) ? usrs : []);
    } catch (err) {
      console.error('API Error:', err);
      setError('Failed to connect to server. Is the backend running on port 5000?');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  // ── Patient Actions ───────────────────────────────────────────
  const addPatient = async (data) => {
    const created = await patientService.create(data);
    if (!created.error) setPatients(prev => [created, ...prev]);
    else alert(created.error);
  };

  const updatePatient = async (id, data) => {
    const updated = await patientService.update(id, data);
    setPatients(prev => prev.map(p => p.id === id ? updated : p));
  };

  const deletePatient = async (id) => {
    await patientService.delete(id);
    // Prisma cascade handles related records; refetch to stay in sync
    await fetchAll();
  };

  // ── Appointment Actions ───────────────────────────────────────
  const addAppointment = async (data) => {
    const created = await appointmentService.create(data);
    if (!created.error) setAppointments(prev => [created, ...prev]);
    else alert(created.error);
  };

  const updateAppointment = async (id, data) => {
    const updated = await appointmentService.update(id, data);
    setAppointments(prev => prev.map(a => a.id === id ? updated : a));
  };

  const deleteAppointment = async (id) => {
    await appointmentService.delete(id);
    setAppointments(prev => prev.filter(a => a.id !== id));
  };

  // ── Billing Actions ───────────────────────────────────────────
  const addInvoice = async (data) => {
    const created = await billingService.create(data);
    if (!created.error) setBilling(prev => [created, ...prev]);
    else alert(created.error);
  };

  const updateInvoice = async (id, data) => {
    const updated = await billingService.update(id, data);
    setBilling(prev => prev.map(b => b.id === id ? updated : b));
  };

  const deleteInvoice = async (id) => {
    await billingService.delete(id);
    setBilling(prev => prev.filter(b => b.id !== id));
  };

  // ── Prescription Actions ──────────────────────────────────────
  const addPrescription = async (data) => {
    const created = await prescriptionService.create(data);
    if (!created.error) setPrescriptions(prev => [created, ...prev]);
    else alert(created.error);
  };

  const updatePrescription = async (id, data) => {
    const updated = await prescriptionService.update(id, data);
    setPrescriptions(prev => prev.map(p => p.id === id ? updated : p));
  };

  const deletePrescription = async (id) => {
    await prescriptionService.delete(id);
    setPrescriptions(prev => prev.filter(p => p.id !== id));
  };

  // ── User Actions (real API) ───────────────────────────────────
  const addUser = async (u) => {
    const created = await userService.create(u);
    if (!created.error) setUsers(prev => [created, ...prev]);
    else alert(created.error);
  };
  const updateUser = async (id, d) => {
    const updated = await userService.update(id, d);
    setUsers(prev => prev.map(u => u.id === id ? updated : u));
  };
  const deleteUser = async (id) => {
    await userService.delete(id);
    setUsers(prev => prev.filter(u => u.id !== id));
  };

  return (
    <DataContext.Provider value={{
      // State
      patients, appointments, billing, prescriptions, users,
      loading, error,
      // Actions
      addPatient, updatePatient, deletePatient,
      addAppointment, updateAppointment, deleteAppointment,
      addInvoice, updateInvoice, deleteInvoice,
      addPrescription, updatePrescription, deletePrescription,
      addUser, updateUser, deleteUser,
      refetch: fetchAll
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
