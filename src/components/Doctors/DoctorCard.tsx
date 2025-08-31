import React from 'react';
import { Star, Clock, Languages, GraduationCap } from 'lucide-react';
import { Doctor } from '../../types';
import { formatCurrency } from '../../utils/currency';
import Card from '../UI/Card';
import Button from '../UI/Button';

interface DoctorCardProps {
  doctor: Doctor;
  onBookAppointment: (doctor: Doctor) => void;
}

const DoctorCard: React.FC<DoctorCardProps> = ({ doctor, onBookAppointment }) => {
  return (
    <Card hover className="p-6">
      <div className="flex items-start space-x-4">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="w-20 h-20 rounded-full object-cover border-4 border-blue-100 dark:border-blue-900"
        />
        <div className="flex-1">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {doctor.name}
              </h3>
              <p className="text-blue-600 dark:text-blue-400 font-medium">
                {doctor.specialty}
              </p>
              <div className="flex items-center mt-1">
                <Clock className="w-4 h-4 text-gray-500 mr-1" />
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {doctor.experience} years experience
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="ml-1 text-sm font-medium text-gray-900 dark:text-white">
                  {doctor.rating}
                </span>
              </div>
              <p className="text-lg font-bold text-green-600 dark:text-green-400 mt-1">
                {formatCurrency(doctor.consultationFee)}
              </p>
            </div>
          </div>
          
          <div className="mt-4 space-y-2">
            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
              <GraduationCap className="w-4 h-4 mr-2" />
              <span>{doctor.qualifications.join(', ')}</span>
            </div>
            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
              <Languages className="w-4 h-4 mr-2" />
              <span>{doctor.languages.join(', ')}</span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {doctor.availableSlots.slice(0, 4).map((slot) => (
              <span
                key={slot}
                className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs rounded-full"
              >
                {slot}
              </span>
            ))}
            {doctor.availableSlots.length > 4 && (
              <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs rounded-full">
                +{doctor.availableSlots.length - 4} more
              </span>
            )}
          </div>

          <div className="mt-6">
            <Button
              onClick={() => onBookAppointment(doctor)}
              className="w-full"
            >
              Book Appointment
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default DoctorCard;