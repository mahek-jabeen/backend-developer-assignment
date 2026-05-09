import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { tasksAPI } from '../utils/api.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import Message from '../components/Message.jsx';
import TaskForm from '../components/TaskForm.jsx';
import TaskList from '../components/TaskList.jsx';
import TaskFilters from '../components/TaskFilters.jsx';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    completed: '',
    priority: '',
    sortBy: 'createdAt',
    sortOrder: 'desc'
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0
  });
  
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchTasks();
  }, [filters, pagination.page]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const params = {
        ...filters,
        page: pagination.page,
        limit: pagination.limit
      };
      
      const response = await tasksAPI.getAll(params);
      const { data } = response.data;
      
      setTasks(data.data || []);
      setPagination(prev => ({
        ...prev,
        total: data.total || 0
      }));
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.error || 'Failed to fetch tasks.' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (taskData) => {
    try {
      setActionLoading(true);
      await tasksAPI.create(taskData);
      setMessage({ type: 'success', text: 'Task created successfully!' });
      setShowForm(false);
      setEditingTask(null);
      fetchTasks();
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.error || 'Failed to create task.' 
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdateTask = async (taskData) => {
    try {
      setActionLoading(true);
      await tasksAPI.update(editingTask._id, taskData);
      setMessage({ type: 'success', text: 'Task updated successfully!' });
      setShowForm(false);
      setEditingTask(null);
      fetchTasks();
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.error || 'Failed to update task.' 
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task? This action cannot be undone.')) {
      try {
        setActionLoading(true);
        await tasksAPI.delete(taskId);
        setMessage({ type: 'success', text: 'Task deleted successfully!' });
        fetchTasks();
      } catch (error) {
        setMessage({ 
          type: 'error', 
        text: error.response?.data?.error || 'Failed to delete task.' 
        });
      } finally {
        setActionLoading(false);
      }
    }
  };

  const handleToggleComplete = async (taskId) => {
    try {
      setActionLoading(true);
      await tasksAPI.toggleComplete(taskId);
      setMessage({ type: 'success', text: 'Task status updated!' });
      fetchTasks();
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.error || 'Failed to update task status.' 
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const handlePageChange = (newPage) => {
    setPagination(prev => ({ ...prev, page: newPage }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalPages = Math.ceil(pagination.total / pagination.limit);

  if (loading && tasks.length === 0) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}>
        <div style={{
          textAlign: 'center',
          padding: '40px',
          backgroundColor: 'white',
          borderRadius: '12px',
          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '4px solid #e3f2fd',
            borderTop: '4px solid #3b82f6',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }}></div>
          <div style={{ marginTop: '20px', color: '#6c757d' }}>Loading your tasks...</div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ 
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      backgroundColor: '#f8f9fa',
      minHeight: '100vh',
      padding: '20px'
    }}>
      {/* Header */}
      <div style={{
        backgroundColor: 'white',
        padding: '20px 30px',
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
        marginBottom: '30px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <div>
            <h1 style={{
              margin: '0',
              fontSize: '32px',
              fontWeight: '700',
              color: '#1f2937',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              Dashboard
            </h1>
            <p style={{
              margin: '0',
              color: '#6c757d',
              fontSize: '16px'
            }}>
              Welcome back, <strong>{user?.name}</strong>!
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setShowForm(true)}
              disabled={actionLoading}
              style={{
                padding: '10px 20px',
                backgroundColor: '#10b981',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: actionLoading ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s'
              }}
            >
              Add Task
            </button>
            
            <button
              onClick={handleLogout}
              disabled={actionLoading}
              style={{
                padding: '10px 20px',
                backgroundColor: '#ef4444',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: actionLoading ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s'
              }}
            >
              Logout
            </button>
          </div>
        </div>

        {/* Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '15px',
          marginTop: '20px'
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '20px',
            borderRadius: '8px',
            textAlign: 'center',
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
          }}>
            <div style={{
              fontSize: '24px',
              fontWeight: '700',
              color: '#1f2937',
              marginBottom: '8px'
            }}>
              Tasks
            </div>
            <div style={{
              fontSize: '32px',
              fontWeight: '700',
              color: '#1f2937'
            }}>
              {pagination.total}
            </div>
          </div>
          
          <div style={{
            backgroundColor: 'white',
            padding: '20px',
            borderRadius: '8px',
            textAlign: 'center',
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
          }}>
            <div style={{
              fontSize: '24px',
              fontWeight: '700',
              color: '#059669',
              marginBottom: '8px'
            }}>
              Completed
            </div>
            <div style={{
              fontSize: '32px',
              fontWeight: '700',
              color: '#059669'
            }}>
              {tasks.filter(t => t.completed).length}
            </div>
          </div>
          
          <div style={{
            backgroundColor: 'white',
            padding: '20px',
            borderRadius: '8px',
            textAlign: 'center',
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
          }}>
            <div style={{
              fontSize: '24px',
              fontWeight: '700',
              color: '#d97706',
              marginBottom: '8px'
            }}>
              Pending
            </div>
            <div style={{
              fontSize: '32px',
              fontWeight: '700',
              color: '#d97706'
            }}>
              {tasks.filter(t => !t.completed).length}
            </div>
          </div>
          
          <div style={{
            backgroundColor: 'white',
            padding: '20px',
            borderRadius: '8px',
            textAlign: 'center',
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
          }}>
            <div style={{
              fontSize: '24px',
              fontWeight: '700',
              color: '#dc2626',
              marginBottom: '8px'
            }}>
              High Priority
            </div>
            <div style={{
              fontSize: '32px',
              fontWeight: '700',
              color: '#dc2626'
            }}>
              {tasks.filter(t => t.priority === 'high' && !t.completed).length}
            </div>
          </div>
        </div>
      </div>

      {message && (
        <Message 
          type={message.type} 
          message={message.text}
          onClose={() => setMessage(null)}
        />
      )}

      {/* Task Form */}
      {showForm && (
        <div style={{
          backgroundColor: 'white',
          padding: '30px',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          marginBottom: '30px'
        }}>
          <h3 style={{
            margin: '0 0 20px 0',
            fontSize: '20px',
            fontWeight: '600',
            color: '#1f2937'
          }}>
            {editingTask ? 'Edit Task' : 'Create New Task'}
          </h3>
          <TaskForm
            task={editingTask}
            onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
            onCancel={() => {
              setShowForm(false);
              setEditingTask(null);
            }}
            loading={actionLoading}
          />
        </div>
      )}

      {/* Filters */}
      <TaskFilters
        filters={filters}
        onFiltersChange={handleFiltersChange}
        loading={loading}
      />

      {/* Task List */}
      <TaskList
        tasks={tasks}
        onEdit={handleEditTask}
        onDelete={handleDeleteTask}
        onToggleComplete={handleToggleComplete}
        loading={actionLoading}
      />

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          gap: '10px',
          marginTop: '30px',
          padding: '20px',
          backgroundColor: 'white',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
        }}>
          <button
            onClick={() => handlePageChange(pagination.page - 1)}
            disabled={pagination.page === 1 || loading}
            style={{
              padding: '8px 16px',
              backgroundColor: pagination.page === 1 || loading ? '#9ca3af' : '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontSize: '14px',
              cursor: pagination.page === 1 || loading ? 'not-allowed' : 'pointer',
              fontWeight: '500'
            }}
          >
            Previous
          </button>
          
          <span style={{
            fontSize: '16px',
            fontWeight: '600',
            color: '#1f2937'
          }}>
            Page {pagination.page} of {totalPages}
          </span>
          
          <button
            onClick={() => handlePageChange(pagination.page + 1)}
            disabled={pagination.page === totalPages || loading}
            style={{
              padding: '8px 16px',
              backgroundColor: pagination.page === totalPages || loading ? '#9ca3af' : '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontSize: '14px',
              cursor: pagination.page === totalPages || loading ? 'not-allowed' : 'pointer',
              fontWeight: '500'
            }}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
