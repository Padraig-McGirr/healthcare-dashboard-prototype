import React, { useState } from 'react';
import type { Patient, User, WeeklyAppointment } from '../types';
import { Sidebar } from './Sidebar';
import { PatientList } from './PatientList';
import { PatientDetail } from './PatientDetail';
import { TodayAppointments } from './TodayAppointments';
import { AppointmentRequest } from './AppointmentRequest';
import { AppointmentsPage } from './AppointmentsPage';
import { mockTodayAppointments, mockAppointmentRequests, mockWeeklyAppointments } from '../data/mockData';
import { 
  Activity, 
  Users, 
  Calendar, 
  TrendingUp,
  Search,
  Bell,
  HelpCircle,
  LogOut
} from 'lucide-react';

interface DashboardProps {
  user: User;
  patients: Patient[];
  onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, patients, onLogout }) => {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [currentPage, setCurrentPage] = useState<string>('overview');
  const [appointments, setAppointments] = useState<WeeklyAppointment[]>(mockWeeklyAppointments);

  const addAppointment = (newAppointment: Omit<WeeklyAppointment, 'id'>) => {
    const appointment: WeeklyAppointment = {
      ...newAppointment,
      id: `custom-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    };
    setAppointments(prev => [...prev, appointment].sort((a, b) => 
      `${a.date} ${a.startTime}`.localeCompare(`${b.date} ${b.startTime}`)
    ));
  };

  const stats = {
    totalPatients: patients.length,
    recentVisits: patients.filter(p => {
      const daysSince = Math.floor((Date.now() - new Date(p.lastVisit).getTime()) / (1000 * 60 * 60 * 24));
      return daysSince <= 7;
    }).length,
    abnormalResults: patients.reduce((count, patient) => {
      if (patient.bloodworkHistory.length === 0) return count;
      const latest = patient.bloodworkHistory[0];
      
      const normalRanges = {
        hemoglobin: patient.gender === 'Male' ? [13.5, 17.5] : [12.0, 15.5],
        whiteBloodCells: [4.5, 11.0],
        platelets: [150, 450],
        glucose: [70, 100]
      };
      
      const isAbnormal = 
        latest.hemoglobin < normalRanges.hemoglobin[0] || latest.hemoglobin > normalRanges.hemoglobin[1] ||
        latest.whiteBloodCells < normalRanges.whiteBloodCells[0] || latest.whiteBloodCells > normalRanges.whiteBloodCells[1] ||
        latest.platelets < normalRanges.platelets[0] || latest.platelets > normalRanges.platelets[1] ||
        latest.glucose < normalRanges.glucose[0] || latest.glucose > normalRanges.glucose[1];
      
      return isAbnormal ? count + 1 : count;
    }, 0),
    pendingReports: Math.floor(patients.length * 0.1) // Mock pending reports
  };

  return (
    <div 
      className="min-h-screen w-full" 
      style={{ 
        background: 'var(--color-background)',
        display: 'flex',
        flexDirection: 'row'
      }}
    >
      {/* Left Sidebar - Fixed Width */}
      <div style={{ flexShrink: 0, width: '256px' }}>
        <Sidebar 
          user={user} 
          currentPage={currentPage}
          onNavigate={setCurrentPage}
          onLogout={onLogout} 
        />
      </div>

      {/* Main Content Area - Full Width */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, width: '100%' }}>
        {/* Full Width Top Header */}
        <div style={{ 
          width: '100%', 
          borderBottom: '1px solid var(--color-border-light)', 
          backgroundColor: 'var(--color-surface)' 
        }}>
          <div style={{ padding: '24px 48px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
              <div>
                <h1 className="text-heading font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                  Welcome, {user.firstName}
                </h1>
                <p className="text-caption" style={{ color: 'var(--color-text-secondary)' }}>
                  Have a nice day at great work
                </p>
              </div>
              
              <div className="flex items-center space-x-6">
                {/* Professional Search */}
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4" 
                          style={{ color: 'var(--color-text-tertiary)' }} />
                  <input
                    type="text"
                    placeholder="Search patients, appointments..."
                    style={{ 
                      paddingLeft: '44px',
                      paddingRight: '20px',
                      paddingTop: '12px',
                      paddingBottom: '12px',
                      width: '320px',
                      borderRadius: '12px',
                      border: '1px solid var(--color-border)',
                      backgroundColor: 'var(--color-background)',
                      color: 'var(--color-text-primary)',
                      fontSize: '14px',
                      transition: 'all 0.2s ease',
                      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
                      outline: 'none'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'var(--color-primary)';
                      e.target.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'var(--color-border)';
                      e.target.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
                    }}
                  />
                </div>
                
                {/* Professional Action Icons */}
                <div className="flex items-center space-x-2">
                  <button 
                    className="p-3 rounded-xl transition-all duration-200 hover:shadow-sm"
                    style={{ 
                      color: 'var(--color-text-tertiary)',
                      backgroundColor: 'var(--color-background)',
                      border: '1px solid var(--color-border-light)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--color-surface)';
                      e.currentTarget.style.color = 'var(--color-text-secondary)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--color-background)';
                      e.currentTarget.style.color = 'var(--color-text-tertiary)';
                    }}
                    title="Help & Support"
                  >
                    <HelpCircle className="w-5 h-5" />
                  </button>
                  <button 
                    className="p-3 rounded-xl transition-all duration-200 hover:shadow-sm relative"
                    style={{ 
                      color: 'var(--color-text-tertiary)',
                      backgroundColor: 'var(--color-background)',
                      border: '1px solid var(--color-border-light)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--color-surface)';
                      e.currentTarget.style.color = 'var(--color-text-secondary)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--color-background)';
                      e.currentTarget.style.color = 'var(--color-text-tertiary)';
                    }}
                    title="Notifications"
                  >
                    <Bell className="w-5 h-5" />
                    {/* Notification Badge */}
                    <span 
                      className="absolute -top-1 -right-1 w-3 h-3 rounded-full text-xs flex items-center justify-center"
                      style={{ 
                        backgroundColor: 'var(--color-error)',
                        color: 'white',
                        fontSize: '10px',
                        fontWeight: '600'
                      }}
                    >
                      5
                    </span>
                  </button>
                </div>
                
              </div>
            </div>
          </div>
        </div>

        {/* Main Dashboard Content - Full Width */}
        {selectedPatient ? (
          <div className="flex-1 p-8 w-full">
            <PatientDetail 
              patient={selectedPatient} 
              onBack={() => setSelectedPatient(null)} 
            />
          </div>
        ) : currentPage === 'appointments' ? (
          <div style={{ flex: 1, padding: '32px', width: '100%' }}>
            <AppointmentsPage appointments={appointments} onAddAppointment={addAppointment} />
          </div>
        ) : (
          <div style={{ flex: 1, padding: '32px', width: '100%' }}>
            {/* Horizontal Stats Cards - CSS Grid Layout */}
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: '1fr 1fr 1fr 1fr', 
              gap: '24px', 
              marginBottom: '48px', 
              width: '100%' 
            }}>
              {/* Purple Gradient - Appointments */}
              <div style={{
                background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.9) 0%, rgba(124, 58, 237, 0.95) 100%)',
                borderRadius: '24px',
                padding: '24px',
                color: 'white',
                boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
                height: '160px',
                display: 'flex',
                flexDirection: 'column' as const,
                justifyContent: 'space-between',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 25px 30px -5px rgb(0 0 0 / 0.15), 0 12px 15px -6px rgb(0 0 0 / 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0px)';
                e.currentTarget.style.boxShadow = '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)';
              }}>
                <Calendar style={{ width: '32px', height: '32px', opacity: 0.9 }} />
                <div>
                  <div style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '4px' }}>
                    {stats.recentVisits}.4k
                  </div>
                  <div style={{ fontSize: '0.875rem', opacity: 0.95, fontWeight: '500' }}>
                    Appointments
                  </div>
                </div>
              </div>

              {/* Red/Pink Gradient - Total Patients */}
              <div style={{
                background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.9) 0%, rgba(220, 38, 38, 0.95) 100%)',
                borderRadius: '24px',
                padding: '24px',
                color: 'white',
                boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
                height: '160px',
                display: 'flex',
                flexDirection: 'column' as const,
                justifyContent: 'space-between',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 25px 30px -5px rgb(0 0 0 / 0.15), 0 12px 15px -6px rgb(0 0 0 / 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0px)';
                e.currentTarget.style.boxShadow = '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)';
              }}>
                <Users style={{ width: '32px', height: '32px', opacity: 0.9 }} />
                <div>
                  <div style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '4px' }}>
                    {stats.totalPatients}.3k
                  </div>
                  <div style={{ fontSize: '0.875rem', opacity: 0.95, fontWeight: '500' }}>
                    Total Patients
                  </div>
                </div>
              </div>

              {/* Orange/Yellow Gradient - Clinic Consulting */}
              <div style={{
                background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.9) 0%, rgba(217, 119, 6, 0.95) 100%)',
                borderRadius: '24px',
                padding: '24px',
                color: 'white',
                boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
                height: '160px',
                display: 'flex',
                flexDirection: 'column' as const,
                justifyContent: 'space-between',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 25px 30px -5px rgb(0 0 0 / 0.15), 0 12px 15px -6px rgb(0 0 0 / 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0px)';
                e.currentTarget.style.boxShadow = '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)';
              }}>
                <Activity style={{ width: '32px', height: '32px', opacity: 0.9 }} />
                <div>
                  <div style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '4px' }}>
                    {stats.abnormalResults}.5k
                  </div>
                  <div style={{ fontSize: '0.875rem', opacity: 0.95, fontWeight: '500' }}>
                    Clinic Consulting
                  </div>
                </div>
              </div>

              {/* Blue Gradient - Video Consulting */}
              <div style={{
                background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.9) 0%, rgba(37, 99, 235, 0.95) 100%)',
                borderRadius: '24px',
                padding: '24px',
                color: 'white',
                boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
                height: '160px',
                display: 'flex',
                flexDirection: 'column' as const,
                justifyContent: 'space-between',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 25px 30px -5px rgb(0 0 0 / 0.15), 0 12px 15px -6px rgb(0 0 0 / 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0px)';
                e.currentTarget.style.boxShadow = '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)';
              }}>
                <TrendingUp style={{ width: '32px', height: '32px', opacity: 0.9 }} />
                <div>
                  <div style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '4px' }}>
                    {stats.pendingReports}.0k
                  </div>
                  <div style={{ fontSize: '0.875rem', opacity: 0.95, fontWeight: '500' }}>
                    Video Consulting
                  </div>
                </div>
              </div>
            </div>

            {/* Three Column Layout - Patients, Appointment Requests, and Today's Appointments */}
            <div className="slide-up w-full" style={{ display: 'grid', gridTemplateColumns: '1fr 380px 380px', gap: '24px' }}>
              {/* Left Column - Patient List */}
              <div>
                <div className="mb-6">
                  <h2 className="text-subheading font-semibold mb-1" style={{ color: 'var(--color-text-primary)' }}>
                    All Patients
                  </h2>
                  <p className="text-small" style={{ color: 'var(--color-text-secondary)' }}>
                    {patients.length} patients registered
                  </p>
                </div>
                <PatientList 
                  patients={patients} 
                  onPatientSelect={setSelectedPatient} 
                />
              </div>
              
              {/* Middle Column - Appointment Requests */}
              <div>
                <AppointmentRequest requests={mockAppointmentRequests} />
              </div>
              
              {/* Right Column - Today's Appointments */}
              <div>
                <TodayAppointments appointments={mockTodayAppointments} />
              </div>
            </div>
            
            {/* Logout Button - Bottom of Overview */}
            <div className="mt-8 pt-6 border-t" style={{ borderColor: 'var(--color-border-light)' }}>
              <button
                onClick={onLogout}
                className="flex items-center space-x-2 px-4 py-3 rounded-lg transition-all duration-200 hover:bg-red-50"
                style={{ 
                  color: 'var(--color-error)',
                  border: '1px solid var(--color-border)',
                  backgroundColor: 'var(--color-surface)'
                }}
              >
                <LogOut className="w-4 h-4" />
                <span className="text-small font-medium">Logout</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};