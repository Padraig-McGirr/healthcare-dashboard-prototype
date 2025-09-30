import React from 'react';
import type { Patient } from '../types';
import { format } from 'date-fns';
import { Users, Calendar, Phone, Mail, ChevronRight } from 'lucide-react';

interface PatientListProps {
  patients: Patient[];
  onPatientSelect: (patient: Patient) => void;
}

export const PatientList: React.FC<PatientListProps> = ({ patients, onPatientSelect }) => {
  const getStatusColor = (lastVisit: string) => {
    const visitDate = new Date(lastVisit);
    const daysSince = Math.floor((Date.now() - visitDate.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysSince <= 7) return 'status-success';
    if (daysSince <= 30) return 'status-warning';
    return 'status-error';
  };

  return (
    <div className="card" style={{ padding: '24px' }}>
      
      <div className="space-y-3">
        {patients.map((patient) => (
          <div
            key={patient.id}
            onClick={() => onPatientSelect(patient)}
            className="p-4 rounded-xl cursor-pointer transition-all duration-200 group hover:shadow-md"
            style={{ 
              backgroundColor: 'var(--color-background)',
              border: '1px solid var(--color-border-light)'
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr auto auto auto auto', gap: '24px', alignItems: 'center', width: '100%' }}>
              {/* Patient Avatar */}
              <div style={{ width: '44px', height: '44px', borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }}>
                {patient.avatar ? (
                  <img 
                    src={patient.avatar} 
                    alt={`${patient.firstName} ${patient.lastName}`}
                    style={{ 
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      objectPosition: 'center'
                    }}
                  />
                ) : (
                  <div 
                    style={{ 
                      width: '44px',
                      height: '44px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '16px',
                      fontWeight: '600',
                      color: 'white',
                      background: 'var(--color-primary)',
                      borderRadius: '50%'
                    }}
                  >
                    {patient.firstName[0]}{patient.lastName[0]}
                  </div>
                )}
              </div>
              
              {/* Patient Name */}
              <div>
                <h3 className="text-body font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                  {patient.firstName} {patient.lastName}
                </h3>
                <div className="text-small" style={{ color: 'var(--color-text-secondary)' }}>
                  ID: {patient.id}
                </div>
              </div>
              
              {/* Age */}
              <div className="text-center">
                <div className="text-caption" style={{ color: 'var(--color-text-secondary)' }}>
                  Age
                </div>
                <div className="text-small font-medium" style={{ color: 'var(--color-text-primary)' }}>
                  {patient.age}
                </div>
              </div>
              
              {/* Gender */}
              <div className="text-center">
                <div className="text-caption" style={{ color: 'var(--color-text-secondary)' }}>
                  Gender
                </div>
                <div className="text-small font-medium" style={{ color: 'var(--color-text-primary)' }}>
                  {patient.gender}
                </div>
              </div>
              
              {/* Last Visit */}
              <div className="text-center">
                <div className="text-caption" style={{ color: 'var(--color-text-secondary)' }}>
                  Last Visit
                </div>
                <div className="text-small font-medium" style={{ color: 'var(--color-text-primary)' }}>
                  {format(new Date(patient.lastVisit), 'MMM dd, yyyy')}
                </div>
              </div>
              
              {/* Status & Arrow */}
              <div className="flex items-center space-x-3">
                <span className={`px-3 py-1 rounded-full text-caption font-medium ${getStatusColor(patient.lastVisit)}`}>
                  {Math.floor((Date.now() - new Date(patient.lastVisit).getTime()) / (1000 * 60 * 60 * 24))} days
                </span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" 
                             style={{ color: 'var(--color-text-tertiary)' }} />
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {patients.length === 0 && (
        <div className="py-12 text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center" 
               style={{ background: 'var(--color-border-light)' }}>
            <Users className="w-8 h-8" style={{ color: 'var(--color-text-tertiary)' }} />
          </div>
          <div className="space-y-2">
            <h3 className="text-body font-medium" style={{ color: 'var(--color-text-primary)' }}>
              No patients found
            </h3>
            <p className="text-small" style={{ color: 'var(--color-text-secondary)' }}>
              Get started by adding a new patient to the system.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};