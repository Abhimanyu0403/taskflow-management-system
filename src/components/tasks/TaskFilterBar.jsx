/**
 * TaskFilterBar Component
 * 
 * A reusable filter bar component that provides search and status filtering
 * for task lists across different pages. Can be easily integrated into
 * any component that displays tasks.
 * 
 * Features:
 * - Search tasks by title and description
 * - Filter by completion status (All/Complete/Incomplete)
 * - Real-time filtering with debounced search
 * - Responsive design
 * - Accessibility support
 * 
 * @author Senior Full-Stack Engineer
 * @version 1.0.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { FaSearch, FaFilter, FaTimes } from 'react-icons/fa';

const TaskFilterBar = ({ 
  tasks, 
  onFilterChange, 
  className = "",
  showStatusFilter = true,
  showSearch = true,
  placeholder = "Search tasks..."
}) => {
  const [filters, setFilters] = useState({
    status: 'all',
    search: ''
  });

  const [counts, setCounts] = useState({
    all: 0,
    complete: 0,
    incomplete: 0
  });

  // Calculate task counts
  useEffect(() => {
    const completeTasks = tasks.filter(task => task.status === 'complete').length;
    const incompleteTasks = tasks.filter(task => task.status === 'incomplete').length;
    
    setCounts({
      all: tasks.length,
      complete: completeTasks,
      incomplete: incompleteTasks
    });
  }, [tasks]);

  // Debounced search to improve performance
  const debouncedSearch = useCallback(
    (() => {
      let timeoutId;
      return (searchTerm) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          const newFilters = { ...filters, search: searchTerm };
          setFilters(newFilters);
          onFilterChange(newFilters);
        }, 300);
      };
    })(),
    [filters, onFilterChange]
  );

  // Handle search input change
  const handleSearchChange = (e) => {
    const searchTerm = e.target.value;
    debouncedSearch(searchTerm);
  };

  // Handle status filter change
  const handleStatusChange = (e) => {
    const status = e.target.value;
    const newFilters = { ...filters, status };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  // Clear all filters
  const clearFilters = () => {
    const newFilters = { status: 'all', search: '' };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  // Check if any filters are active
  const hasActiveFilters = filters.status !== 'all' || filters.search.trim() !== '';

  return (
    <div className={`bg-white p-4 rounded-lg shadow-sm border border-gray-200 ${className}`}>
      <div className="flex flex-col sm:flex-row gap-4 items-center">
        {/* Search Input */}
        {showSearch && (
          <div className="flex-1 min-w-0">
            <label htmlFor="task-search" className="sr-only">
              Search tasks
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSearch className="text-gray-400" aria-hidden="true" />
              </div>
              <input
                id="task-search"
                type="text"
                className="pl-10 pr-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                placeholder={placeholder}
                defaultValue={filters.search}
                onChange={handleSearchChange}
                aria-label="Search tasks"
              />
              {filters.search && (
                <button
                  onClick={() => {
                    const newFilters = { ...filters, search: '' };
                    setFilters(newFilters);
                    onFilterChange(newFilters);
                  }}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                  aria-label="Clear search"
                >
                  <FaTimes aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Status Filter */}
        {showStatusFilter && (
          <div className="sm:w-48">
            <label htmlFor="status-filter" className="sr-only">
              Filter by status
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaFilter className="text-gray-400" aria-hidden="true" />
              </div>
              <select
                id="status-filter"
                className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                value={filters.status}
                onChange={handleStatusChange}
                aria-label="Filter tasks by status"
              >
                <option value="all">All Tasks ({counts.all})</option>
                <option value="complete">Complete ({counts.complete})</option>
                <option value="incomplete">Incomplete ({counts.incomplete})</option>
              </select>
            </div>
          </div>
        )}

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="px-3 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-md transition-colors flex items-center gap-1"
            aria-label="Clear all filters"
          >
            <FaTimes aria-hidden="true" />
            Clear
          </button>
        )}
      </div>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="mt-3 flex flex-wrap gap-2">
          {filters.status !== 'all' && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              Status: {filters.status === 'complete' ? 'Complete' : 'Incomplete'}
            </span>
          )}
          {filters.search && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
              Search: "{filters.search}"
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default TaskFilterBar; 