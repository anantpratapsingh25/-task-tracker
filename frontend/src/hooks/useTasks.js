import { useState, useEffect, useCallback, useRef } from 'react';
import { taskAPI } from '../utils/api';

const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [summary, setSummary] = useState({ todo: 0, inProgress: 0, completed: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [notification, setNotification] = useState(null);

  // Filters & sort
  const [filters, setFilters] = useState({ status: '', priority: '', search: '', sort: '-createdAt' });

  const notifyTimer = useRef(null);

  const showNotification = useCallback((message, type = 'success') => {
    if (notifyTimer.current) clearTimeout(notifyTimer.current);
    setNotification({ message, type });
    notifyTimer.current = setTimeout(() => setNotification(null), 3500);
  }, []);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {};
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      if (filters.search) params.search = filters.search;
      if (filters.sort) params.sort = filters.sort;

      const res = await taskAPI.getAll(params);
      setTasks(res.data.data);
      setSummary(res.data.summary);
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to load tasks';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const createTask = async (taskData) => {
    try {
      const res = await taskAPI.create(taskData);
      setTasks(prev => [res.data.data, ...prev]);
      setSummary(prev => ({ ...prev, [res.data.data.status === 'todo' ? 'todo' : res.data.data.status === 'in-progress' ? 'inProgress' : 'completed']: prev[res.data.data.status === 'todo' ? 'todo' : res.data.data.status === 'in-progress' ? 'inProgress' : 'completed'] + 1 }));
      showNotification('Task created successfully!');
      await fetchTasks(); // refresh summary counts
      return { success: true };
    } catch (err) {
      const errors = err.response?.data?.errors;
      const msg = errors ? errors.map(e => e.message).join(', ') : (err.response?.data?.message || 'Failed to create task');
      showNotification(msg, 'error');
      return { success: false, errors };
    }
  };

  const updateTask = async (id, taskData) => {
    try {
      const res = await taskAPI.update(id, taskData);
      setTasks(prev => prev.map(t => t._id === id ? res.data.data : t));
      showNotification('Task updated!');
      await fetchTasks();
      return { success: true };
    } catch (err) {
      const errors = err.response?.data?.errors;
      const msg = errors ? errors.map(e => e.message).join(', ') : (err.response?.data?.message || 'Failed to update task');
      showNotification(msg, 'error');
      return { success: false, errors };
    }
  };

  const patchTask = async (id, data) => {
    try {
      const res = await taskAPI.patch(id, data);
      setTasks(prev => prev.map(t => t._id === id ? res.data.data : t));
      showNotification('Task updated!');
      await fetchTasks();
      return { success: true };
    } catch (err) {
      showNotification('Failed to update task', 'error');
      return { success: false };
    }
  };

  const deleteTask = async (id) => {
    try {
      await taskAPI.delete(id);
      setTasks(prev => prev.filter(t => t._id !== id));
      showNotification('Task deleted.');
      await fetchTasks();
      return { success: true };
    } catch (err) {
      showNotification('Failed to delete task', 'error');
      return { success: false };
    }
  };

  const deleteCompleted = async () => {
    try {
      const res = await taskAPI.deleteCompleted();
      showNotification(res.data.message);
      await fetchTasks();
    } catch (err) {
      showNotification('Failed to delete completed tasks', 'error');
    }
  };

  return {
    tasks,
    summary,
    loading,
    error,
    notification,
    filters,
    setFilters,
    fetchTasks,
    createTask,
    updateTask,
    patchTask,
    deleteTask,
    deleteCompleted
  };
};

export default useTasks;
