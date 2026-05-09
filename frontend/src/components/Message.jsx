import React from 'react';

const Message = ({ type, message, onClose }) => {
  const getStyles = () => {
    switch (type) {
      case 'success':
        return {
          backgroundColor: '#10b981',
          color: '#065f46',
          border: '1px solid #059669',
          icon: '✓'
        };
      case 'error':
        return {
          backgroundColor: '#ef4444',
          color: '#f8f9fa',
          border: '1px solid #dc2626',
          icon: '⚠️'
        };
      default:
        return {
          backgroundColor: '#3b82f6',
          color: '#1e293b',
          border: '1px solid #9ca3af',
          icon: 'ℹ️'
        };
    }
  };

  return (
    <div
      style={{
        ...getStyles(),
        padding: '16px 20px',
        borderRadius: '8px',
        marginBottom: '16px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: '14px',
        fontWeight: '500',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ fontSize: '18px' }}>{getStyles().icon}</span>
        <span>{message}</span>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '18px',
            cursor: 'pointer',
            color: 'inherit',
            opacity: '0.7',
            padding: '4px',
            borderRadius: '4px',
            transition: 'opacity 0.2s'
          }}
          onMouseOver={(e) => {
            e.target.style.opacity = '1';
          }}
          onMouseOut={(e) => {
            e.target.style.opacity = '0.7';
          }}
        >
          ×
        </button>
      )}
    </div>
  );
};

export default Message;
