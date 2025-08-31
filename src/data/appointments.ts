import { Appointment } from '../types';

export const appointments: Appointment[] = [
  {
    id: '1',
    doctorId: '1',
    doctorName: 'Dr. Rajesh Sharma',
    specialty: 'Cardiology',
    date: '2025-01-15',
    time: '10:00',
    status: 'upcoming',
    consultationFee: 800,
    patientName: 'Rahul Verma',
    reason: 'Chest pain consultation'
  },
  {
    id: '2',
    doctorId: '2',
    doctorName: 'Dr. Priya Patel',
    specialty: 'Dermatology',
    date: '2025-01-10',
    time: '15:00',
    status: 'completed',
    consultationFee: 700,
    patientName: 'Rahul Verma',
    reason: 'Skin rash treatment'
  },
  {
    id: '3',
    doctorId: '4',
    doctorName: 'Dr. Sneha Gupta',
    specialty: 'Pediatrics',
    date: '2025-01-20',
    time: '09:00',
    status: 'upcoming',
    consultationFee: 600,
    patientName: 'Arjun Verma',
    reason: 'Regular checkup'
  }
];