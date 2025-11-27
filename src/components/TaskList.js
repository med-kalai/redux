// src/components/TaskList.js (Alternative version)
import React from 'react';
import { useSelector } from 'react-redux';
import Task from './Task';

const TaskList = () => {
  const { tasks, filter } = useSelector(state => state);

  // Filter tasks based on current filter
  const filteredTasks = tasks.filter(task => {
    switch (filter) {
      case 'completed':
        return task.completed;
      case 'active':
        return !task.completed;
      case 'all':
      default:
        return true;
    }
  });

  return (
    <div style={styles.container}>
      <h2>Tasks ({filteredTasks.length})</h2>
      
      {filteredTasks.length === 0 ? (
        <div style={styles.noTasks}>
          <p style={styles.noTasksText}>
            {filter === 'all' 
              ? 'No tasks yet. Add a task above!' 
              : `No ${filter} tasks found.`
            }
          </p>
          {filter !== 'all' && (
            <p style={styles.hintText}>
              Try changing the filter or adding new tasks.
            </p>
          )}
        </div>
      ) : (
        <div style={styles.tasks}>
          {filteredTasks.map(task => (
            <Task key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    marginTop: '20px'
  },
  tasks: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  noTasks: {
    textAlign: 'center',
    padding: '40px 20px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    border: '2px dashed #dee2e6'
  },
  noTasksText: {
    color: '#6c757d',
    fontSize: '16px',
    margin: '0 0 10px 0'
  },
  hintText: {
    color: '#868e96',
    fontSize: '14px',
    margin: '0',
    fontStyle: 'italic'
  }
};

export default TaskList;
