import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import type { WeeklyAppointment } from '../types';
import { format, startOfWeek, addDays, isSameDay, parseISO } from 'date-fns';
import { AddAppointmentModal } from './AddAppointmentModal';

interface AppointmentsPageProps {
  appointments: WeeklyAppointment[];
  onAddAppointment: (appointment: Omit<WeeklyAppointment, 'id'>) => void;
}

export const AppointmentsPage: React.FC<AppointmentsPageProps> = ({ appointments, onAddAppointment }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const weekStart = useMemo(() => startOfWeek(new Date(), { weekStartsOn: 1 }), []);
  const weekDays = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  }, [weekStart]);

  const timeSlots = useMemo(() => {
    const slots = [];
    for (let hour = 8; hour <= 18; hour++) {
      if (hour === 12) {
        slots.push('12 PM');
      } else if (hour > 12) {
        slots.push(`${hour - 12} PM`);
      } else {
        slots.push(`${hour} AM`);
      }
    }
    return slots;
  }, []);

  const getAppointmentsForDay = (date: Date) => {
    return appointments.filter(apt => {
      const aptDate = parseISO(apt.date);
      return isSameDay(aptDate, date);
    });
  };

  const getAppointmentPosition = (startTime: string) => {
    const startHour = parseInt(startTime.split(':')[0]);
    const startMinute = parseInt(startTime.split(':')[1]);
    
    // Convert to position based on 9 AM start
    const hoursSinceNine = startHour - 9;
    const top = hoursSinceNine * 80 + (startMinute / 60) * 80;
    
    return {
      top: `${top}px`,
      height: '70px' // Fixed height for all appointments
    };
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Video Consulting': return '#3b82f6';
      case 'Clinic Consulting': return '#10b981';
      case 'Follow-up': return '#f59e0b';
      case 'New Patient': return '#ef4444';
      default: return '#6b7280';
    }
  };

  return (
    <div className="flex flex-col h-full" style={{ backgroundColor: 'var(--color-background)' }}>
      {/* Header */}
      <div className="bg-white border-b" style={{ borderColor: 'var(--color-border)', padding: '12px 32px' }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: 'var(--color-text-primary)', marginBottom: '16px' }}>
              Appointment
            </h1>
          </div>
          
          <div className="flex items-center justify-between w-full">
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button 
                  className="p-2 rounded-lg border"
                  style={{ 
                    backgroundColor: 'white',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text-secondary)'
                  }}
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                  <span style={{ fontSize: '14px', fontWeight: '500', color: 'var(--color-text-secondary)' }}>
                    JAN
                  </span>
                  <span style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--color-text-primary)' }}>
                    10
                  </span>
                </div>
                
                <button 
                  className="p-2 rounded-lg border"
                  style={{ 
                    backgroundColor: 'white',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text-secondary)'
                  }}
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
              
              <div className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>
                {format(weekStart, 'MMM d, yyyy')} - {format(addDays(weekStart, 6), 'MMM d, yyyy')}
              </div>
            </div>
            
            <button 
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium"
              style={{ 
                backgroundColor: 'var(--color-primary)',
                color: 'white'
              }}
            >
              <Plus className="w-4 h-4" />
              Add appointment
            </button>
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="flex-1 bg-white" style={{ margin: '20px', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--color-border)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          {/* Header Row with Days */}
          <div style={{ display: 'flex', borderBottom: '1px solid var(--color-border)' }}>
            {/* Empty top-left corner */}
            <div style={{ width: '120px', padding: '16px', borderRight: '1px solid var(--color-border)' }}></div>
            
            {/* Day Headers - Side by Side */}
            {weekDays.map((day, dayIndex) => (
              <div 
                key={dayIndex}
                style={{ 
                  flex: 1,
                  padding: '16px',
                  borderRight: dayIndex < weekDays.length - 1 ? '1px solid var(--color-border)' : 'none',
                  backgroundColor: dayIndex === 5 || dayIndex === 6 ? '#f8fafc' : 'white',
                  textAlign: 'center'
                }}
              >
                <div className="text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                  {format(day, 'EEE')}
                </div>
                <div 
                  className="text-lg font-bold"
                  style={{ 
                    color: isSameDay(day, new Date()) ? 'var(--color-primary)' : 'var(--color-text-primary)'
                  }}
                >
                  {format(day, 'd')}
                </div>
              </div>
            ))}
          </div>

          {/* Time Rows */}
          {timeSlots.map((timeSlot, timeIndex) => (
            <div key={timeSlot} style={{ display: 'flex', borderBottom: timeIndex < timeSlots.length - 1 ? '1px solid var(--color-border)' : 'none' }}>
              {/* Time column */}
              <div 
                style={{ 
                  width: '120px',
                  padding: '16px',
                  borderRight: '1px solid var(--color-border)',
                  height: '80px',
                  color: 'var(--color-text-tertiary)',
                  fontSize: '14px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'flex-end',
                  paddingTop: '8px'
                }}
              >
                {timeSlot}
              </div>
              
              {/* Day columns */}
              {weekDays.map((day, dayIndex) => {
                const dayAppointments = getAppointmentsForDay(day);
                const timeAppointments = dayAppointments.filter(apt => {
                  const hour = parseInt(apt.startTime.split(':')[0]);
                  const timeSlotHour = timeSlot.includes('PM') && !timeSlot.includes('12') 
                    ? parseInt(timeSlot.split(' ')[0]) + 12 
                    : timeSlot.includes('12 PM') 
                    ? 12 
                    : parseInt(timeSlot.split(' ')[0]);
                  return hour === timeSlotHour;
                });

                return (
                  <div 
                    key={`${timeIndex}-${dayIndex}`}
                    style={{ 
                      flex: 1,
                      borderRight: dayIndex < weekDays.length - 1 ? '1px solid var(--color-border)' : 'none',
                      height: '80px',
                      backgroundColor: dayIndex === 5 || dayIndex === 6 ? '#f8fafc' : 'white',
                      position: 'relative'
                    }}
                  >
                    {timeAppointments.map((appointment) => {
                      const typeColor = getTypeColor(appointment.type);
                      
                      return (
                        <div
                          key={appointment.id}
                          style={{
                            position: 'absolute',
                            top: '4px',
                            left: '4px',
                            right: '4px',
                            bottom: '4px',
                            backgroundColor: `${typeColor}20`,
                            borderLeft: `3px solid ${typeColor}`,
                            borderRadius: '6px',
                            padding: '8px',
                            cursor: 'pointer'
                          }}
                        >
                          <div style={{ fontSize: '10px', fontWeight: '500', color: 'var(--color-text-primary)', lineHeight: '1.2' }}>
                            {appointment.startTime}
                          </div>
                          <div style={{ fontSize: '11px', fontWeight: '600', color: 'var(--color-text-primary)', marginTop: '2px', lineHeight: '1.2' }}>
                            {appointment.patientName}
                          </div>
                          <div style={{ fontSize: '9px', color: 'var(--color-text-secondary)', marginTop: '2px', lineHeight: '1.2' }}>
                            {appointment.type}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Add Appointment Modal */}
      <AddAppointmentModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={onAddAppointment}
      />
    </div>
  );
};