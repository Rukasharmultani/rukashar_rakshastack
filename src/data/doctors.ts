import { Doctor } from '../types';

export const doctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Rajesh Sharma',
    specialty: 'Cardiology',
    experience: 15,
    rating: 4.8,
    consultationFee: 800,
    image: 'https://images.pexels.com/photos/612608/pexels-photo-612608.jpeg?auto=compress&cs=tinysrgb&w=400',
    availableSlots: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
    qualifications: ['MBBS', 'MD Cardiology', 'DM Cardiology'],
    languages: ['Hindi', 'English', 'Gujarati']
  },
  {
    id: '2',
    name: 'Dr. Priya Patel',
    specialty: 'Dermatology',
    experience: 12,
    rating: 4.9,
    consultationFee: 700,
    image: 'https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=400',
    availableSlots: ['10:00', '11:00', '12:00', '15:00', '16:00', '17:00'],
    qualifications: ['MBBS', 'MD Dermatology', 'Fellowship in Cosmetic Dermatology'],
    languages: ['Hindi', 'English', 'Punjabi']
  },
  {
    id: '3',
    name: 'Dr. Amit Kumar',
    specialty: 'Orthopedics',
    experience: 18,
    rating: 4.7,
    consultationFee: 900,
    image: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=400',
    availableSlots: ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00'],
    qualifications: ['MBBS', 'MS Orthopedics', 'Fellowship in Joint Replacement'],
    languages: ['Hindi', 'English', 'Bengali']
  },
  {
    id: '4',
    name: 'Dr. Sneha Gupta',
    specialty: 'Pediatrics',
    experience: 10,
    rating: 4.9,
    consultationFee: 600,
    image: 'https://images.pexels.com/photos/8376277/pexels-photo-8376277.jpeg?auto=compress&cs=tinysrgb&w=400',
    availableSlots: ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00'],
    qualifications: ['MBBS', 'MD Pediatrics', 'Fellowship in Neonatology'],
    languages: ['Hindi', 'English', 'Marathi']
  },
  {
    id: '5',
    name: 'Dr. Vikram Singh',
    specialty: 'Neurology',
    experience: 20,
    rating: 4.8,
    consultationFee: 1200,
    image: 'https://images.pexels.com/photos/6812540/pexels-photo-6812540.jpeg?auto=compress&cs=tinysrgb&w=400',
    availableSlots: ['09:00', '10:00', '11:00', '15:00', '16:00'],
    qualifications: ['MBBS', 'MD Medicine', 'DM Neurology'],
    languages: ['Hindi', 'English', 'Tamil']
  },
  {
    id: '6',
    name: 'Dr. Meera Iyer',
    specialty: 'Gynecology',
    experience: 14,
    rating: 4.9,
    consultationFee: 750,
    image: 'https://images.pexels.com/photos/7659451/pexels-photo-7659451.jpeg?auto=compress&cs=tinysrgb&w=400',
    availableSlots: ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00'],
    qualifications: ['MBBS', 'MD Gynecology', 'Fellowship in Laparoscopy'],
    languages: ['Hindi', 'English', 'Telugu', 'Malayalam']
  }
];