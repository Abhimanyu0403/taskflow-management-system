import React, { useState, useEffect } from "react";
import TaskFilterBar from "../tasks/TaskFilterBar";
import { filterTasks } from "../../utils/taskFilters";

const statusStyles = {
  Pending: "bg-red-200 text-red-800 px-2 py-1 rounded",
  "In Progress": "bg-yellow-200 text-yellow-800 px-2 py-1 rounded",
};

const PendingTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [filters, setFilters] = useState({ status: 'all', search: '' });

  useEffect(() => {
    // Fetch tasks from localStorage
    const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    console.log("Stored Tasks:", storedTasks); // ✅ Debugging step

    // Filter tasks that are pending (progress < 100)
    const pendingTasks = storedTasks.filter((task) => task.progress < 100);
    setTasks(pendingTasks);
    setFilteredTasks(pendingTasks);
  }, []);

  /**
   * Handle filter changes
   * 
   * @param {Object} newFilters - New filter criteria
   */
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    const filtered = filterTasks(tasks, newFilters);
    setFilteredTasks(filtered);
  };

  return (
    <div className="bg-white p-4 shadow rounded-lg">
      <h3 className="text-xl font-semibold mb-4">Pending Tasks</h3>
      
      {/* Task Filter Bar */}
      <div className="mb-4">
        <TaskFilterBar
          tasks={tasks}
          onFilterChange={handleFilterChange}
          placeholder="Search pending tasks..."
        />
      </div>

      {/* Results count */}
      <div className="mb-3 text-sm text-gray-500">
        Showing {filteredTasks.length} of {tasks.length} pending tasks
      </div>

      <ul>
        {filteredTasks.length === 0 ? (
          <li className="text-center py-4 text-gray-500">
            <p>No pending tasks match your filters</p>
            <button
              className="mt-2 px-4 py-2 text-sm text-blue-600 hover:text-blue-800"
              onClick={() => {
                const resetFilters = { status: 'all', search: '' };
                handleFilterChange(resetFilters);
              }}
            >
              Reset Filters
            </button>
          </li>
        ) : (
          filteredTasks.map((task, index) => (
            <li key={index} className="flex justify-between items-center border-b py-2">
              <span>{task.title}</span> {/* ✅ Removed Assigned Name */}
              <span className={statusStyles[task.status] || "bg-gray-200 text-gray-800 px-2 py-1 rounded"}>
                {task.status || "Pending"}
              </span>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default PendingTasks;
