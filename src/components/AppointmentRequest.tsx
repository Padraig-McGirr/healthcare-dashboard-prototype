import React from 'react';
import { Calendar, Clock, User, Phone, Mail, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

interface AppointmentRequest {
  id: string;
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  requestedDate: string;
  requestedTime: string;
  appointmentType: 'Clinic Consulting' | 'Video Consulting' | 'Follow-up' | 'New Patient';
  priority: 'High' | 'Medium' | 'Low';
  status: 'Pending' | 'Approved' | 'Declined';
  notes?: string;
  requestedAt: string;
}

interface AppointmentRequestProps {
  requests: AppointmentRequest[];
}

export const AppointmentRequest: React.FC<AppointmentRequestProps> = ({ requests }) => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'var(--color-error)';
      case 'Medium': return 'var(--color-warning)';
      case 'Low': return 'var(--color-success)';
      default: return 'var(--color-secondary)';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Approved': return <CheckCircle className="w-4 h-4" style={{ color: 'var(--color-success)' }} />;
      case 'Declined': return <XCircle className="w-4 h-4" style={{ color: 'var(--color-error)' }} />;
      case 'Pending': return <AlertCircle className="w-4 h-4" style={{ color: 'var(--color-warning)' }} />;
      default: return <AlertCircle className="w-4 h-4" style={{ color: 'var(--color-secondary)' }} />;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Video Consulting': return '💻';
      case 'Clinic Consulting': return '🏥';
      case 'Follow-up': return '🔄';
      case 'New Patient': return '👋';
      default: return '📅';
    }
  };

  return (
    <div className="card" style={{ padding: '24px' }}>
      <div className="mb-6">
        <h2 className="text-subheading font-semibold mb-1" style={{ color: 'var(--color-text-primary)' }}>
          Appointment Requests
        </h2>
        <p className="text-small" style={{ color: 'var(--color-text-secondary)' }}>
          5 pending requests
        </p>
      </div>

      <div className="space-y-3">
        {requests.slice(0, 5).map((request) => (
          <div
            key={request.id}
            className="p-3 rounded-xl transition-all duration-200 hover:shadow-sm"
            style={{ 
              backgroundColor: 'var(--color-background)',
              border: '1px solid var(--color-border-light)'
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h4 className="text-small font-semibold mb-1" style={{ color: 'var(--color-text-primary)' }}>
                  {request.patientName}
                </h4>
                <div className="flex items-center">
                  <span className="text-caption" style={{ color: 'var(--color-text-secondary)' }}>
                    {request.requestedDate} • {request.requestedTime}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <span className="text-caption" style={{ color: 'var(--color-text-tertiary)' }}>
                  {request.appointmentType}
                </span>
                <span 
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: getPriorityColor(request.priority) }}
                />
                <div className="flex space-x-2">
                  <button 
                    className="p-1 rounded-full transition-all duration-200 hover:bg-green-50"
                    style={{ 
                      color: 'var(--color-success)',
                      background: 'transparent',
                      border: 'none',
                      cursor: request.status === 'Pending' ? 'pointer' : 'default'
                    }}
                    title="Approve"
                    disabled={request.status !== 'Pending'}
                  >
                    <CheckCircle className="w-5 h-5" />
                  </button>
                  <button 
                    className="p-1 rounded-full transition-all duration-200 hover:bg-red-50"
                    style={{ 
                      color: 'var(--color-error)',
                      background: 'transparent',
                      border: 'none',
                      cursor: request.status === 'Pending' ? 'pointer' : 'default'
                    }}
                    title="Decline"
                    disabled={request.status !== 'Pending'}
                  >
                    <XCircle className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Show more button */}
      {requests.length > 5 && (
        <div className="mt-4 text-center">
          <button 
            className="text-small font-medium transition-colors"
            style={{ color: 'var(--color-primary)' }}
          >
            View all {requests.length} requests →
          </button>
        </div>
      )}
    </div>
  );
};