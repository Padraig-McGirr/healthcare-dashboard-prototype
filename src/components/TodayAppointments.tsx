import React from 'react';
import type { TodayAppointment } from '../types';
import { Clock, Video, Stethoscope, UserPlus, Check, Clock as ClockPending, X } from 'lucide-react';

interface TodayAppointmentsProps {
  appointments: TodayAppointment[];
}

export const TodayAppointments: React.FC<TodayAppointmentsProps> = ({ appointments }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed': return 'var(--color-success)';
      case 'Pending': return 'var(--color-warning)';
      case 'Cancelled': return 'var(--color-error)';
      case 'Completed': return 'var(--color-secondary)';
      default: return 'var(--color-secondary)';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Confirmed': return <Check className="w-3 h-3" />;
      case 'Pending': return <ClockPending className="w-3 h-3" />;
      case 'Cancelled': return <X className="w-3 h-3" />;
      case 'Completed': return <Check className="w-3 h-3" />;
      default: return <ClockPending className="w-3 h-3" />;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Video Consulting': return <Video className="w-4 h-4" />;
      case 'Clinic Consulting': return <Stethoscope className="w-4 h-4" />;
      case 'Follow-up': return <Clock className="w-4 h-4" />;
      case 'New Patient': return <UserPlus className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="card" style={{ padding: '24px' }}>
      <div className="mb-6">
        <h2 className="text-subheading font-semibold mb-1" style={{ color: 'var(--color-text-primary)' }}>
          Today's Appointments
        </h2>
        <p className="text-small" style={{ color: 'var(--color-text-secondary)' }}>
          {appointments.length} appointments scheduled
        </p>
      </div>

      <div className="space-y-4">
        {appointments.map((appointment) => (
          <div
            key={appointment.id}
            className="flex items-center justify-between p-4 rounded-xl transition-all duration-200 hover:shadow-md"
            style={{ 
              backgroundColor: 'var(--color-background)',
              border: '1px solid var(--color-border-light)'
            }}
          >
            <div className="flex items-center space-x-3">
              {/* Time Badge */}
              <div 
                className="px-3 py-1 rounded-lg text-caption font-medium"
                style={{ 
                  backgroundColor: 'var(--color-primary)',
                  color: 'white'
                }}
              >
                {appointment.time}
              </div>

              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-small font-medium" style={{ color: 'var(--color-text-primary)' }}>
                    {appointment.patientName}
                  </span>
                  <div style={{ color: 'var(--color-text-tertiary)' }}>
                    {getTypeIcon(appointment.type)}
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className="text-caption" style={{ color: 'var(--color-text-secondary)' }}>
                    {appointment.type}
                  </span>
                  <span className="text-caption" style={{ color: 'var(--color-text-tertiary)' }}>
                    • {appointment.duration}
                  </span>
                </div>
              </div>
            </div>

            {/* Status Badge */}
            <div 
              className="flex items-center space-x-1 px-2 py-1 rounded-lg text-caption font-medium"
              style={{ 
                backgroundColor: `${getStatusColor(appointment.status)}15`,
                color: getStatusColor(appointment.status)
              }}
            >
              {getStatusIcon(appointment.status)}
              <span>{appointment.status}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mt-6 pt-4 border-t" style={{ borderColor: 'var(--color-border-light)' }}>
        <div className="flex space-x-2">
          <button 
            className="flex-1 py-2 px-3 rounded-lg text-small font-medium transition-colors"
            style={{ 
              backgroundColor: 'var(--color-primary)',
              color: 'white'
            }}
          >
            View All
          </button>
          <button 
            className="flex-1 py-2 px-3 rounded-lg text-small font-medium transition-colors border"
            style={{ 
              backgroundColor: 'var(--color-surface)',
              color: 'var(--color-text-secondary)',
              borderColor: 'var(--color-border)'
            }}
          >
            Add New
          </button>
        </div>
      </div>
    </div>
  );
};