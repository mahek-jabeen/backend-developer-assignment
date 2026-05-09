import React from 'react';
import Message from './Message.jsx';

const TaskList = ({ 
  tasks, 
  onEdit, 
  onDelete, 
  onToggleComplete, 
  loading = false 
}) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return '#dc3545';
      case 'medium':
        return '#ffc107';
      case 'low':
        return '#28a745';
      default:
        return '#6c757d';
    }
  };

  const getDueDateStatus = (dueDate) => {
    if (!dueDate) return null;
    
    const now = new Date();
    const due = new Date(dueDate);
    const diffTime = due - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return { text: 'Overdue', color: '#dc3545' };
    } else if (diffDays === 0) {
      return { text: 'Due today', color: '#ffc107' };
    } else if (diffDays === 1) {
      return { text: 'Due tomorrow', color: '#ffc107' };
    } else if (diffDays <= 7) {
      return { text: `Due in ${diffDays} days`, color: '#ffc107' };
    } else {
      return { text: `Due in ${diffDays} days`, color: '#28a745' };
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <div>Loading tasks...</div>
      </div>
    );
  }

  if (!tasks || tasks.length === 0) {
    return (
      <div style={{ 
        textAlign: 'center', 
        padding: '40px', 
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
        border: '1px solid #dee2e6'
      }}>
        <div style={{ fontSize: '18px', color: '#6c757d', marginBottom: '10px' }}>
          📋
        </div>
        <h3 style={{ color: '#6c757d', marginBottom: '10px' }}>
          No tasks found
        </h3>
        <p style={{ color: '#6c757d' }}>
          Create your first task to get started!
        </p>
      </div>
    );
  }

  return (
    <div style={{ display: 'grid', gap: '16px' }}>
      {tasks.map(task => {
        const dueStatus = getDueDateStatus(task.dueDate);
        
        return (
          <div
            key={task._id}
            style={{
              backgroundColor: 'white',
              padding: '20px',
              borderRadius: '8px',
              border: '1px solid #dee2e6',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              transition: 'all 0.2s ease',
              opacity: task.completed ? 0.7 : 1,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.15)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ flex: 1, marginRight: '15px' }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                  <h3 style={{ 
                    margin: 0, 
                    fontSize: '18px',
                    color: task.completed ? '#6c757d' : '#333',
                    textDecoration: task.completed ? 'line-through' : 'none',
                    fontWeight: '600'
                  }}>
                    {task.title}
                  </h3>
                  {task.completed && (
                    <span style={{
                      marginLeft: '10px',
                      padding: '2px 8px',
                      backgroundColor: '#28a745',
                      color: 'white',
                      borderRadius: '12px',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}>
                      ✓ Completed
                    </span>
                  )}
                </div>
                
                <p style={{ 
                  margin: '0 0 12px 0', 
                  color: task.completed ? '#6c757d' : '#666',
                  lineHeight: '1.5'
                }}>
                  {task.description}
                </p>
                
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                  <span style={{
                    padding: '4px 10px',
                    borderRadius: '16px',
                    backgroundColor: getPriorityColor(task.priority),
                    color: 'white',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    textTransform: 'uppercase'
                  }}>
                    {task.priority}
                  </span>
                  
                  {dueStatus && (
                    <span style={{
                      padding: '4px 10px',
                      borderRadius: '16px',
                      backgroundColor: dueStatus.color + '20',
                      color: dueStatus.color,
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}>
                      {dueStatus.text}
                    </span>
                  )}
                  
                  <span style={{ 
                    fontSize: '12px', 
                    color: '#6c757d',
                    marginLeft: 'auto'
                  }}>
                    Created: {formatDate(task.createdAt)}
                  </span>
                </div>
              </div>
              
              <div style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                gap: '8px',
                minWidth: '120px'
              }}>
                <button
                  onClick={() => onToggleComplete(task._id)}
                  disabled={loading}
                  style={{
                    padding: '8px 12px',
                    backgroundColor: task.completed ? '#ffc107' : '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    fontSize: '14px',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    fontWeight: 'bold',
                    transition: 'background-color 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = task.completed ? '#e0a800' : '#218838';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = task.completed ? '#ffc107' : '#28a745';
                  }}
                >
                  {task.completed ? '↺ Undo' : '✓ Complete'}
                </button>
                
                <button
                  onClick={() => onEdit(task)}
                  disabled={loading}
                  style={{
                    padding: '8px 12px',
                    backgroundColor: '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    fontSize: '14px',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    fontWeight: 'bold',
                    transition: 'background-color 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#0056b3';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#007bff';
                  }}
                >
                  ✏️ Edit
                </button>
                
                <button
                  onClick={() => onDelete(task._id)}
                  disabled={loading}
                  style={{
                    padding: '8px 12px',
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    fontSize: '14px',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    fontWeight: 'bold',
                    transition: 'background-color 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#c82333';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#dc3545';
                  }}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TaskList;
