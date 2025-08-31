import React, { useState } from 'react';
import { useDarkMode } from './hooks/useDarkMode';
import { Doctor, Appointment } from './types';
import { appointments as initialAppointments } from './data/appointments';

// Components
import Header from './components/Layout/Header';
import Hero from './components/Home/Hero';
import StatsSection from './components/Stats/StatsSection';
import ServicesSection from './components/Services/ServicesSection';
import DoctorsList from './components/Doctors/DoctorsList';
import AppointmentsList from './components/Appointments/AppointmentsList';
import ContactSection from './components/Contact/ContactSection';
import Footer from './components/Footer/Footer';
import BookingModal from './components/Appointments/BookingModal';

function App() {
  const { isDark, toggleDarkMode } = useDarkMode();
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);

  const handleBookAppointment = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setIsBookingModalOpen(true);
  };

  const handleConfirmBooking = (appointmentData: any) => {
    const newAppointment: Appointment = {
      id: Date.now().toString(),
      ...appointmentData,
      status: 'upcoming' as const
    };
    setAppointments(prev => [newAppointment, ...prev]);
    
    // Show success message (in a real app, this would be a toast notification)
    alert(`Appointment booked successfully with ${appointmentData.doctorName}!`);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
      <Header isDark={isDark} toggleDarkMode={toggleDarkMode} />
      
      <main>
        <Hero />
        <StatsSection />
        <ServicesSection />
        <DoctorsList onBookAppointment={handleBookAppointment} />
        <AppointmentsList appointments={appointments} />
        <ContactSection />
      </main>

      <Footer />

      <BookingModal
        doctor={selectedDoctor}
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        onConfirm={handleConfirmBooking}
      />
    </div>
  );
}

export default App;