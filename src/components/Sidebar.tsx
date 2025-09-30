import React from 'react';
import { 
  Activity, 
  Calendar,
  UserCheck,
  Clock,
  CreditCard,
  MessageSquare,
  FileText,
  Settings,
  LogOut
} from 'lucide-react';

interface SidebarProps {
  user: {
    firstName: string;
    lastName: string;
    role: string;
  };
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ user, onLogout }) => {
  const menuItems = [
    { icon: Activity, label: 'Overview', active: true },
    { icon: Calendar, label: 'Appointment', active: false },
    { icon: UserCheck, label: 'My Patient', active: false },
    { icon: Clock, label: 'Schedule Timings', active: false },
    { icon: CreditCard, label: 'Payments', active: false },
    { icon: MessageSquare, label: 'Message', active: false },
    { icon: FileText, label: 'Blog', active: false },
    { icon: Settings, label: 'Settings', active: false },
  ];

  return (
    <div 
      style={{ 
        width: '256px',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        borderRight: '1px solid var(--color-border-light)',
        background: 'var(--color-surface)',
        boxShadow: 'var(--shadow-sm)'
      }}>
      {/* Logo/Header */}
      <div className="p-6 border-b" style={{ borderColor: 'var(--color-border-light)' }}>
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" 
               style={{ background: 'var(--color-primary)' }}>
            <Activity className="w-5 h-5 text-white" />
          </div>
          <span className="text-subheading font-semibold" 
                style={{ color: 'var(--color-text-primary)' }}>
            Doct.
          </span>
        </div>
      </div>

      {/* Navigation */}
      <div style={{ flex: 1, padding: '16px' }}>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={index}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 16px',
                  borderRadius: '12px',
                  textAlign: 'left',
                  transition: 'all 0.2s',
                  border: 'none',
                  cursor: 'pointer',
                  background: item.active 
                    ? 'linear-gradient(135deg, #1e293b 0%, #334155 100%)'
                    : 'transparent',
                  color: item.active ? 'white' : '#6b7280',
                  fontWeight: item.active ? '500' : '400'
                }}
                onMouseEnter={(e) => {
                  if (!item.active) {
                    e.currentTarget.style.backgroundColor = '#f9fafb';
                    e.currentTarget.style.color = '#111827';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!item.active) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = '#6b7280';
                  }
                }}
              >
                <Icon style={{ width: '20px', height: '20px', color: item.active ? 'white' : '#9ca3af' }} />
                <span style={{ fontSize: '14px', color: item.active ? 'white' : 'inherit' }}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* User Profile */}
      <div style={{ 
        position: 'absolute', 
        bottom: 0, 
        left: 0, 
        right: 0, 
        padding: '16px', 
        borderTop: '1px solid var(--color-border-light)' 
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div className="w-10 h-10 rounded-full flex items-center justify-center" 
               style={{ background: 'var(--color-primary)', opacity: 0.1 }}>
            <span className="text-small font-medium" 
                  style={{ color: 'var(--color-primary)' }}>
              {user.firstName[0]}{user.lastName[0]}
            </span>
          </div>
          <div>
            <div className="text-small font-medium" 
                 style={{ color: 'var(--color-text-primary)' }}>
              {user.firstName} {user.lastName}
            </div>
            <div className="text-caption" 
                 style={{ color: 'var(--color-text-secondary)' }}>
              {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};