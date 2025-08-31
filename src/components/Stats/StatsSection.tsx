import React from 'react';
import { TrendingUp, Award, Heart, Clock } from 'lucide-react';
import Card from '../UI/Card';

const StatsSection: React.FC = () => {
  const stats = [
    {
      icon: Heart,
      label: 'Successful Treatments',
      value: '25,000+',
      description: 'Lives improved through quality care',
      color: 'text-red-500'
    },
    {
      icon: Award,
      label: 'Medical Awards',
      value: '50+',
      description: 'Recognition for excellence',
      color: 'text-yellow-500'
    },
    {
      icon: TrendingUp,
      label: 'Patient Satisfaction',
      value: '98%',
      description: 'Rated by our patients',
      color: 'text-green-500'
    },
    {
      icon: Clock,
      label: 'Average Wait Time',
      value: '< 15 min',
      description: 'Quick and efficient service',
      color: 'text-blue-500'
    }
  ];

  return (
    <section className="py-16 bg-white dark:bg-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Trusted Healthcare Provider
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Numbers that reflect our commitment to providing exceptional healthcare services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} hover className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-full">
                  <stat.icon className={`w-8 h-8 ${stat.color}`} />
                </div>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {stat.value}
              </h3>
              <p className="font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {stat.label}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {stat.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;