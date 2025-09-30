import React from 'react';
import type { Patient } from '../types';
import { format } from 'date-fns';
import { 
  ArrowLeft, 
  User, 
  Calendar, 
  Phone, 
  Mail, 
  MapPin,
  Activity,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';
import { BloodworkChart } from './BloodworkChart';

interface PatientDetailProps {
  patient: Patient;
  onBack: () => void;
}

export const PatientDetail: React.FC<PatientDetailProps> = ({ patient, onBack }) => {
  const latestBloodwork = patient.bloodworkHistory[0];
  
  const isAbnormal = (value: number, normal: number[]): boolean => {
    return value < normal[0] || value > normal[1];
  };

  const getValueStatus = (value: number, normal: number[]) => {
    if (isAbnormal(value, normal)) {
      return {
        color: 'var(--color-error)',
        backgroundColor: 'var(--color-error-bg)',
        borderColor: 'var(--color-error)'
      };
    }
    return {
      color: 'var(--color-success)',
      backgroundColor: 'var(--color-success-bg)',
      borderColor: 'var(--color-success)'
    };
  };

  const normalRanges = {
    hemoglobin: patient.gender === 'Male' ? [13.5, 17.5] : [12.0, 15.5],
    whiteBloodCells: [4.5, 11.0],
    platelets: [150, 450],
    glucose: [70, 100],
    cholesterolTotal: [0, 200],
    hdl: patient.gender === 'Male' ? [40, 100] : [50, 100],
    ldl: [0, 100],
    triglycerides: [0, 150]
  };

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Header */}
      <div className="card" style={{ padding: '32px', marginBottom: '24px' }}>
        <div style={{ marginBottom: '24px' }}>
          <button
            onClick={onBack}
            style={{
              display: 'flex',
              alignItems: 'center',
              color: 'var(--color-primary)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500',
              transition: 'color 0.2s'
            }}
          >
            <ArrowLeft className="h-4 w-4" style={{ marginRight: '8px' }} />
            Back to Patient List
          </button>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px' }}>
          <div 
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              overflow: 'hidden',
              marginRight: '24px'
            }}
          >
            {patient.avatar ? (
              <img 
                src={patient.avatar} 
                alt={`${patient.firstName} ${patient.lastName}`}
                style={{ 
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  objectPosition: 'center'
                }}
              />
            ) : (
              <div 
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'var(--color-primary)',
                  color: 'white',
                  fontSize: '24px',
                  fontWeight: '600'
                }}
              >
                {patient.firstName[0]}{patient.lastName[0]}
              </div>
            )}
          </div>
          <div>
            <h1 style={{ 
              fontSize: '2rem', 
              fontWeight: '700', 
              color: 'var(--color-text-primary)',
              marginBottom: '4px'
            }}>
              {patient.firstName} {patient.lastName}
            </h1>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '16px' }}>ID: {patient.id}</p>
          </div>
        </div>
        
        {/* Patient Information Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '24px',
          padding: '24px',
          backgroundColor: 'var(--color-background)',
          borderRadius: '12px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Calendar style={{ width: '18px', height: '18px', color: 'var(--color-text-tertiary)' }} />
            <div>
              <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>Age</p>
              <p style={{ fontSize: '16px', fontWeight: '600', color: 'var(--color-text-primary)' }}>{patient.age} years</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <User style={{ width: '18px', height: '18px', color: 'var(--color-text-tertiary)' }} />
            <div>
              <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>Gender</p>
              <p style={{ fontSize: '16px', fontWeight: '600', color: 'var(--color-text-primary)' }}>{patient.gender}</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Phone style={{ width: '18px', height: '18px', color: 'var(--color-text-tertiary)' }} />
            <div>
              <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>Phone</p>
              <p style={{ fontSize: '16px', fontWeight: '600', color: 'var(--color-text-primary)' }}>{patient.phone}</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Calendar style={{ width: '18px', height: '18px', color: 'var(--color-text-tertiary)' }} />
            <div>
              <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>Last Visit</p>
              <p style={{ fontSize: '16px', fontWeight: '600', color: 'var(--color-text-primary)' }}>{format(new Date(patient.lastVisit), 'MMM dd, yyyy')}</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Mail style={{ width: '18px', height: '18px', color: 'var(--color-text-tertiary)' }} />
            <div>
              <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>Email</p>
              <p style={{ fontSize: '16px', fontWeight: '600', color: 'var(--color-text-primary)' }}>{patient.email}</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <MapPin style={{ width: '18px', height: '18px', color: 'var(--color-text-tertiary)' }} />
            <div>
              <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>Address</p>
              <p style={{ fontSize: '16px', fontWeight: '600', color: 'var(--color-text-primary)' }}>{patient.address}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Latest Bloodwork Results */}
      {latestBloodwork && (
        <div className="card" style={{ padding: '32px', marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Activity style={{ width: '24px', height: '24px', color: 'var(--color-error)', marginRight: '12px' }} />
              <h2 style={{ fontSize: '24px', fontWeight: '600', color: 'var(--color-text-primary)' }}>Latest Bloodwork Results</h2>
            </div>
            <span style={{ fontSize: '14px', color: 'var(--color-text-secondary)', padding: '8px 16px', backgroundColor: 'var(--color-background)', borderRadius: '8px' }}>
              {format(new Date(latestBloodwork.testDate), 'MMM dd, yyyy')}
            </span>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            <div style={{
              padding: '20px',
              borderRadius: '12px',
              border: '2px solid',
              ...getValueStatus(latestBloodwork.hemoglobin, normalRanges.hemoglobin)
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <div>
                  <p style={{ fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>Hemoglobin</p>
                  <p style={{ fontSize: '28px', fontWeight: '700' }}>{latestBloodwork.hemoglobin}</p>
                  <p style={{ fontSize: '12px', opacity: 0.8 }}>g/dL</p>
                </div>
                {isAbnormal(latestBloodwork.hemoglobin, normalRanges.hemoglobin) && (
                  <AlertTriangle style={{ width: '20px', height: '20px' }} />
                )}
              </div>
              <p style={{ fontSize: '11px', opacity: 0.9 }}>
                Normal: {normalRanges.hemoglobin[0]}-{normalRanges.hemoglobin[1]} g/dL
              </p>
            </div>
            
            <div style={{
              padding: '20px',
              borderRadius: '12px',
              border: '2px solid',
              ...getValueStatus(latestBloodwork.whiteBloodCells, normalRanges.whiteBloodCells)
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <div>
                  <p style={{ fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>White Blood Cells</p>
                  <p style={{ fontSize: '28px', fontWeight: '700' }}>{latestBloodwork.whiteBloodCells}</p>
                  <p style={{ fontSize: '12px', opacity: 0.8 }}>K/uL</p>
                </div>
                {isAbnormal(latestBloodwork.whiteBloodCells, normalRanges.whiteBloodCells) && (
                  <AlertTriangle style={{ width: '20px', height: '20px' }} />
                )}
              </div>
              <p style={{ fontSize: '11px', opacity: 0.9 }}>
                Normal: {normalRanges.whiteBloodCells[0]}-{normalRanges.whiteBloodCells[1]} K/uL
              </p>
            </div>
            
            <div style={{
              padding: '20px',
              borderRadius: '12px',
              border: '2px solid',
              ...getValueStatus(latestBloodwork.platelets, normalRanges.platelets)
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <div>
                  <p style={{ fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>Platelets</p>
                  <p style={{ fontSize: '28px', fontWeight: '700' }}>{latestBloodwork.platelets}</p>
                  <p style={{ fontSize: '12px', opacity: 0.8 }}>K/uL</p>
                </div>
                {isAbnormal(latestBloodwork.platelets, normalRanges.platelets) && (
                  <AlertTriangle style={{ width: '20px', height: '20px' }} />
                )}
              </div>
              <p style={{ fontSize: '11px', opacity: 0.9 }}>
                Normal: {normalRanges.platelets[0]}-{normalRanges.platelets[1]} K/uL
              </p>
            </div>
            
            <div style={{
              padding: '20px',
              borderRadius: '12px',
              border: '2px solid',
              ...getValueStatus(latestBloodwork.glucose, normalRanges.glucose)
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <div>
                  <p style={{ fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>Glucose</p>
                  <p style={{ fontSize: '28px', fontWeight: '700' }}>{latestBloodwork.glucose}</p>
                  <p style={{ fontSize: '12px', opacity: 0.8 }}>mg/dL</p>
                </div>
                {isAbnormal(latestBloodwork.glucose, normalRanges.glucose) && (
                  <AlertTriangle style={{ width: '20px', height: '20px' }} />
                )}
              </div>
              <p style={{ fontSize: '11px', opacity: 0.9 }}>
                Normal: {normalRanges.glucose[0]}-{normalRanges.glucose[1]} mg/dL
              </p>
            </div>
          </div>
          
          {/* Cholesterol Panel */}
          <div style={{ marginTop: '32px', paddingTop: '32px', borderTop: '1px solid var(--color-border)' }}>
            <h3 style={{ fontSize: '20px', fontWeight: '600', color: 'var(--color-text-primary)', marginBottom: '24px' }}>Cholesterol Panel</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
              <div className={`p-4 rounded-lg ${getValueStatus(latestBloodwork.cholesterol.total, normalRanges.cholesterolTotal)}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Total</p>
                    <p className="text-2xl font-bold">{latestBloodwork.cholesterol.total}</p>
                    <p className="text-xs">mg/dL</p>
                  </div>
                  {isAbnormal(latestBloodwork.cholesterol.total, normalRanges.cholesterolTotal) && (
                    <AlertTriangle className="h-5 w-5" />
                  )}
                </div>
                <p className="text-xs mt-1">Normal: &lt;{normalRanges.cholesterolTotal[1]} mg/dL</p>
              </div>
              
              <div className={`p-4 rounded-lg ${getValueStatus(latestBloodwork.cholesterol.hdl, normalRanges.hdl)}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">HDL</p>
                    <p className="text-2xl font-bold">{latestBloodwork.cholesterol.hdl}</p>
                    <p className="text-xs">mg/dL</p>
                  </div>
                  {isAbnormal(latestBloodwork.cholesterol.hdl, normalRanges.hdl) && (
                    <AlertTriangle className="h-5 w-5" />
                  )}
                </div>
                <p className="text-xs mt-1">Normal: &gt;{normalRanges.hdl[0]} mg/dL</p>
              </div>
              
              <div className={`p-4 rounded-lg ${getValueStatus(latestBloodwork.cholesterol.ldl, normalRanges.ldl)}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">LDL</p>
                    <p className="text-2xl font-bold">{latestBloodwork.cholesterol.ldl}</p>
                    <p className="text-xs">mg/dL</p>
                  </div>
                  {isAbnormal(latestBloodwork.cholesterol.ldl, normalRanges.ldl) && (
                    <AlertTriangle className="h-5 w-5" />
                  )}
                </div>
                <p className="text-xs mt-1">Normal: &lt;{normalRanges.ldl[1]} mg/dL</p>
              </div>
              
              <div className={`p-4 rounded-lg ${getValueStatus(latestBloodwork.cholesterol.triglycerides, normalRanges.triglycerides)}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Triglycerides</p>
                    <p className="text-2xl font-bold">{latestBloodwork.cholesterol.triglycerides}</p>
                    <p className="text-xs">mg/dL</p>
                  </div>
                  {isAbnormal(latestBloodwork.cholesterol.triglycerides, normalRanges.triglycerides) && (
                    <AlertTriangle className="h-5 w-5" />
                  )}
                </div>
                <p className="text-xs mt-1">Normal: &lt;{normalRanges.triglycerides[1]} mg/dL</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bloodwork Trends Chart */}
      {patient.bloodworkHistory.length > 1 && (
        <div className="card" style={{ padding: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
            <TrendingUp style={{ width: '24px', height: '24px', color: 'var(--color-primary)', marginRight: '12px' }} />
            <h2 style={{ fontSize: '24px', fontWeight: '600', color: 'var(--color-text-primary)' }}>Bloodwork Trends</h2>
          </div>
          <BloodworkChart bloodworkHistory={patient.bloodworkHistory} />
        </div>
      )}
    </div>
  );
};