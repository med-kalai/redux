import React from 'react';
import { useDispatch, useSelector } from 'react-redux';


const setFilter = (filter) => ({
  type: 'SET_FILTER',
  payload: filter
});

const Filter = () => {
  const dispatch = useDispatch();
  
 
  const state = useSelector(state => state);
  const currentFilter = state.filter || 'all';
  const tasks = state.tasks || [];

  const taskCounts = {
    all: tasks.length,
    active: tasks.filter(task => !task.completed).length,
    completed: tasks.filter(task => task.completed).length
  };

  const filters = [
    { key: 'all', label: 'All' },
    { key: 'active', label: 'Active' },
    { key: 'completed', label: 'Completed' }
  ];

  return (
    <div style={{ margin: '20px 0', padding: '15px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h3 style={{ margin: '0 0 15px 0' }}>Filter Tasks</h3>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        {filters.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => dispatch(setFilter(key))}
            style={{
              padding: '8px 16px',
              border: '2px solid #007bff',
              backgroundColor: currentFilter === key ? '#007bff' : 'white',
              color: currentFilter === key ? 'white' : '#007bff',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            {label} ({taskCounts[key]})
          </button>
        ))}
      </div>
    </div>
  );
};

export default Filter;




    
