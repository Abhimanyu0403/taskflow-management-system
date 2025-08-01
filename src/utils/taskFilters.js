/**
 * Task Filtering Utilities
 * 
 * Utility functions for filtering tasks based on various criteria
 * including search terms and completion status.
 * 
 * @author Senior Full-Stack Engineer
 * @version 1.0.0
 */

/**
 * Filter tasks based on search term and status
 * 
 * @param {Array} tasks - Array of task objects
 * @param {Object} filters - Filter criteria object
 * @param {string} filters.search - Search term for title and description
 * @param {string} filters.status - Status filter ('all', 'complete', 'incomplete')
 * @returns {Array} Filtered array of tasks
 */
export const filterTasks = (tasks, filters) => {
  let filteredTasks = [...tasks];

  // Apply status filter
  if (filters.status && filters.status !== 'all') {
    filteredTasks = filteredTasks.filter(task => task.status === filters.status);
  }

  // Apply search filter
  if (filters.search && filters.search.trim()) {
    const searchTerm = filters.search.toLowerCase().trim();
    filteredTasks = filteredTasks.filter(task => {
      const title = (task.title || '').toLowerCase();
      const description = (task.description || '').toLowerCase();
      
      return title.includes(searchTerm) || description.includes(searchTerm);
    });
  }

  return filteredTasks;
};

/**
 * Get task counts by status
 * 
 * @param {Array} tasks - Array of task objects
 * @returns {Object} Object with counts for all, complete, and incomplete tasks
 */
export const getTaskCounts = (tasks) => {
  const completeTasks = tasks.filter(task => task.status === 'complete').length;
  const incompleteTasks = tasks.filter(task => task.status === 'incomplete').length;
  
  return {
    all: tasks.length,
    complete: completeTasks,
    incomplete: incompleteTasks
  };
};

/**
 * Sort tasks by various criteria
 * 
 * @param {Array} tasks - Array of task objects
 * @param {string} sortBy - Sort criteria ('date', 'priority', 'title', 'status')
 * @param {string} sortOrder - Sort order ('asc' or 'desc')
 * @returns {Array} Sorted array of tasks
 */
export const sortTasks = (tasks, sortBy = 'date', sortOrder = 'desc') => {
  const sortedTasks = [...tasks];

  sortedTasks.sort((a, b) => {
    let aValue, bValue;

    switch (sortBy) {
      case 'title':
        aValue = (a.title || '').toLowerCase();
        bValue = (b.title || '').toLowerCase();
        break;
      case 'priority':
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        aValue = priorityOrder[a.priority] || 0;
        bValue = priorityOrder[b.priority] || 0;
        break;
      case 'status':
        aValue = a.status === 'complete' ? 1 : 0;
        bValue = b.status === 'complete' ? 1 : 0;
        break;
      case 'date':
      default:
        aValue = new Date(a.createdAt || a.dueDate || 0);
        bValue = new Date(b.createdAt || b.dueDate || 0);
        break;
    }

    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  return sortedTasks;
};

/**
 * Get unique values for a specific field from tasks
 * Useful for creating filter options
 * 
 * @param {Array} tasks - Array of task objects
 * @param {string} field - Field name to extract unique values from
 * @returns {Array} Array of unique values
 */
export const getUniqueValues = (tasks, field) => {
  const values = tasks.map(task => task[field]).filter(Boolean);
  return [...new Set(values)];
}; 