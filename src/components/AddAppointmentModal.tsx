import React, { useState } from 'react';
import { X, Calendar, Clock, User, Video, Users, UserPlus } from 'lucide-react';
import type { WeeklyAppointment } from '../types';
import { format, addDays, startOfWeek } from 'date-fns';

interface AddAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (appointment: Omit<WeeklyAppointment, 'id'>) => void;
}

export const AddAppointmentModal: React.FC<AddAppointmentModalProps> = ({ 
  isOpen, 
  onClose, 
  onSubmit 
}) => {
  const [patientName, setPatientName] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [appointmentType, setAppointmentType] = useState<'Clinic Consulting' | 'Video Consulting' | 'Follow-up' | 'New Patient'>('Clinic Consulting');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 });
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  
  const timeSlots = Array.from({ length: 11 }, (_, i) => {
    const hour = i + 8; // 8 AM to 6 PM
    return `${hour.toString().padStart(2, '0')}:00`;
  });

  const appointmentTypes = [
    { value: 'Clinic Consulting', label: 'Clinic Consulting', icon: Users },
    { value: 'Video Consulting', label: 'Video Consulting', icon: Video },
    { value: 'Follow-up', label: 'Follow-up', icon: User },
    { value: 'New Patient', label: 'New Patient', icon: UserPlus }
  ] as const;

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!patientName.trim()) {
      newErrors.patientName = 'Patient name is required';
    }
    if (!selectedDate) {
      newErrors.selectedDate = 'Date is required';
    }
    if (!selectedTime) {
      newErrors.selectedTime = 'Time is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const newAppointment: Omit<WeeklyAppointment, 'id'> = {
      patientId: `temp-${Date.now()}`,
      patientName: patientName.trim(),
      date: selectedDate,
      startTime: selectedTime,
      endTime: calculateEndTime(selectedTime, appointmentType),
      type: appointmentType,
      status: 'Confirmed',
      notes: appointmentType === 'New Patient' ? 'Initial consultation' : 
             appointmentType === 'Follow-up' ? 'Follow-up visit' : undefined
    };

    onSubmit(newAppointment);
    handleClose();
  };

  const calculateEndTime = (startTime: string, type: typeof appointmentType): string => {
    const [hours, minutes] = startTime.split(':').map(Number);
    const duration = type === 'New Patient' ? 60 : type === 'Follow-up' ? 30 : 45;
    const endHours = hours + Math.floor(duration / 60);
    const endMinutes = minutes + (duration % 60);
    
    return `${endHours.toString().padStart(2, '0')}:${endMinutes.toString().padStart(2, '0')}`;
  };

  const handleClose = () => {
    setPatientName('');
    setSelectedDate('');
    setSelectedTime('');
    setAppointmentType('Clinic Consulting');
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        padding: '16px'
      }}
      onClick={handleClose}
    >
      <div 
        style={{
          backgroundColor: 'white',
          borderRadius: '20px',
          boxShadow: '0 32px 64px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.05)',
          width: '100%',
          maxWidth: '600px',
          maxHeight: '95vh',
          overflow: 'hidden'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ 
          padding: '32px 32px 24px 32px', 
          borderBottom: '1px solid #f1f5f9',
          background: 'linear-gradient(135deg, #fafbfc 0%, #f8fafc 100%)'
        }}>
          <div className="flex items-center justify-between">
            <div>
              <h2 style={{ 
                fontSize: '24px', 
                fontWeight: '700', 
                color: 'var(--color-text-primary)',
                marginBottom: '4px'
              }}>
                Add New Appointment
              </h2>
              <p style={{ 
                fontSize: '14px', 
                color: 'var(--color-text-secondary)'
              }}>
                Schedule a new appointment for your patient
              </p>
            </div>
            <button 
              onClick={handleClose}
              style={{
                padding: '8px',
                borderRadius: '12px',
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                color: 'var(--color-text-tertiary)',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#f1f5f9';
                e.currentTarget.style.color = 'var(--color-text-secondary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'white';
                e.currentTarget.style.color = 'var(--color-text-tertiary)';
              }}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Form */}
        <div style={{ maxHeight: 'calc(95vh - 200px)', overflow: 'auto' }}>
          <form onSubmit={handleSubmit} style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Patient Name */}
          <div>
            <label style={{ 
              display: 'block', 
              fontSize: '15px', 
              fontWeight: '600', 
              color: 'var(--color-text-primary)',
              marginBottom: '8px'
            }}>
              Patient Name
            </label>
            <input
              type="text"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              style={{ 
                width: '100%',
                padding: '16px 20px',
                borderRadius: '12px',
                border: `2px solid ${errors.patientName ? 'var(--color-error)' : '#e2e8f0'}`,
                backgroundColor: '#fafbfc',
                color: 'var(--color-text-primary)',
                fontSize: '16px',
                transition: 'all 0.2s ease',
                outline: 'none'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = 'var(--color-primary)';
                e.target.style.backgroundColor = 'white';
                e.target.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = errors.patientName ? 'var(--color-error)' : '#e2e8f0';
                e.target.style.backgroundColor = '#fafbfc';
                e.target.style.boxShadow = 'none';
              }}
              placeholder="Enter patient full name"
            />
            {errors.patientName && (
              <p style={{ fontSize: '13px', color: 'var(--color-error)', marginTop: '6px' }}>
                {errors.patientName}
              </p>
            )}
          </div>

          {/* Date and Time Selection */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <label style={{ 
                display: 'block', 
                fontSize: '15px', 
                fontWeight: '600', 
                color: 'var(--color-text-primary)',
                marginBottom: '8px'
              }}>
                Date
              </label>
              <select
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                style={{ 
                  width: '100%',
                  padding: '16px 20px',
                  borderRadius: '12px',
                  border: `2px solid ${errors.selectedDate ? 'var(--color-error)' : '#e2e8f0'}`,
                  backgroundColor: '#fafbfc',
                  color: 'var(--color-text-primary)',
                  fontSize: '16px',
                  outline: 'none'
                }}
              >
                <option value="">Select a date</option>
                {weekDays.map((day) => (
                  <option key={format(day, 'yyyy-MM-dd')} value={format(day, 'yyyy-MM-dd')}>
                    {format(day, 'EEEE, MMM d')}
                  </option>
                ))}
              </select>
              {errors.selectedDate && (
                <p style={{ fontSize: '13px', color: 'var(--color-error)', marginTop: '6px' }}>
                  {errors.selectedDate}
                </p>
              )}
            </div>

            <div>
              <label style={{ 
                display: 'block', 
                fontSize: '15px', 
                fontWeight: '600', 
                color: 'var(--color-text-primary)',
                marginBottom: '8px'
              }}>
                Time
              </label>
              <select
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                style={{ 
                  width: '100%',
                  padding: '16px 20px',
                  borderRadius: '12px',
                  border: `2px solid ${errors.selectedTime ? 'var(--color-error)' : '#e2e8f0'}`,
                  backgroundColor: '#fafbfc',
                  color: 'var(--color-text-primary)',
                  fontSize: '16px',
                  outline: 'none'
                }}
              >
                <option value="">Select a time</option>
                {timeSlots.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
              {errors.selectedTime && (
                <p style={{ fontSize: '13px', color: 'var(--color-error)', marginTop: '6px' }}>
                  {errors.selectedTime}
                </p>
              )}
            </div>
          </div>

          {/* Appointment Type */}
          <div>
            <label style={{ 
              display: 'block', 
              fontSize: '15px', 
              fontWeight: '600', 
              color: 'var(--color-text-primary)',
              marginBottom: '12px'
            }}>
              Appointment Type
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {appointmentTypes.map((type) => {
                const Icon = type.icon;
                const isSelected = appointmentType === type.value;
                return (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => setAppointmentType(type.value)}
                    style={{
                      padding: '16px 20px',
                      borderRadius: '12px',
                      border: `2px solid ${isSelected ? 'var(--color-primary)' : '#e2e8f0'}`,
                      backgroundColor: isSelected ? 'var(--color-primary)' : 'white',
                      color: isSelected ? 'white' : 'var(--color-text-primary)',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      textAlign: 'left'
                    }}
                  >
                    <Icon className="w-5 h-5" />
                    <div>
                      <div>{type.label}</div>
                      <div style={{ 
                        fontSize: '12px', 
                        opacity: 0.8,
                        marginTop: '2px'
                      }}>
                        {type.value === 'New Patient' ? '60 min' : 
                         type.value === 'Follow-up' ? '30 min' : '45 min'}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Duration Info */}
          <div style={{ 
            padding: '20px', 
            borderRadius: '12px', 
            backgroundColor: '#f8fafc',
            border: '1px solid #e2e8f0'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <div style={{ 
                width: '8px', 
                height: '8px', 
                borderRadius: '50%', 
                backgroundColor: 'var(--color-primary)' 
              }}></div>
              <p style={{ fontSize: '14px', fontWeight: '600', color: 'var(--color-text-primary)' }}>
                Appointment Summary
              </p>
            </div>
            <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>
              Duration: {appointmentType === 'New Patient' ? '60 minutes' : 
                        appointmentType === 'Follow-up' ? '30 minutes' : '45 minutes'}
            </p>
            {selectedTime && (
              <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)' }}>
                End time: {calculateEndTime(selectedTime, appointmentType)}
              </p>
            )}
          </div>
        </form>
        </div>

        {/* Actions */}
        <div style={{ 
          padding: '24px 32px 32px 32px', 
          borderTop: '1px solid #f1f5f9',
          backgroundColor: '#fafbfc'
        }}>
          <div style={{ display: 'flex', gap: '16px' }}>
            <button
              type="button"
              onClick={handleClose}
              style={{ 
                flex: 1,
                padding: '16px 24px',
                borderRadius: '12px',
                border: '2px solid #e2e8f0',
                backgroundColor: 'white',
                color: 'var(--color-text-secondary)',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              style={{ 
                flex: 2,
                padding: '16px 24px',
                borderRadius: '12px',
                border: 'none',
                backgroundColor: 'var(--color-primary)',
                color: 'white',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)'
              }}
            >
              Add Appointment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};