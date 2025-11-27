
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { deleteTask, toggleTask, editTask } from '../redux/action';

const Task = ({ task }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);
  const dispatch = useDispatch();

  const handleDelete = () => {
    dispatch(deleteTask(task.id));
  };

  const handleToggle = () => {
    dispatch(toggleTask(task.id));
  };

  const handleEdit = () => {
    if (isEditing && editText.trim()) {
      dispatch(editTask(task.id, editText.trim()));
    }
    setIsEditing(!isEditing);
  };

  return (
    <div style={styles.task}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={handleToggle}
        style={styles.checkbox}
      />
      
      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleEdit}
          autoFocus
          style={styles.editInput}
        />
      ) : (
        <span
          style={{
            ...styles.text,
            textDecoration: task.completed ? 'line-through' : 'none',
            color: task.completed ? '#888' : '#000'
          }}
        >
          {task.text}
        </span>
      )}

      <div style={styles.actions}>
        <button onClick={handleEdit} style={styles.editBtn}>
          {isEditing ? 'Save' : 'Edit'}
        </button>
        <button onClick={handleDelete} style={styles.deleteBtn}>
          Delete
        </button>
      </div>
    </div>
  );
};

const styles = {
  task: {
    display: 'flex',
    alignItems: 'center',
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    marginBottom: '10px',
    gap: '10px'
  },
  checkbox: {
    marginRight: '10px'
  },
  text: {
    flex: 1,
    fontSize: '16px'
  },
  editInput: {
    flex: 1,
    padding: '5px',
    border: '1px solid #007bff',
    borderRadius: '4px'
  },
  actions: {
    display: 'flex',
    gap: '5px'
  },
  editBtn: {
    padding: '5px 10px',
    backgroundColor: '#ffc107',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  },
  deleteBtn: {
    padding: '5px 10px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  }
};

export default Task;


            
            


