export const ADD_TASK = 'ADD_TASK';
export const DELETE_TASK = 'DELETE_TASK';
export const TOGGLE_TASK = 'TOGGLE_TASK';
export const EDIT_TASK = 'EDIT_TASK';
export const SET_FILTER = 'SET_FILTER';


export const addTask = (text) => ({
  type: ADD_TASK,
  payload: {
    id: Date.now(),
    text,
    completed: false
  }
});

export const deleteTask = (id) => ({
  type: DELETE_TASK,
  payload: id
});

export const toggleTask = (id) => ({
  type: TOGGLE_TASK,
  payload: id
});

export const editTask = (id, newText) => ({
  type: EDIT_TASK,
  payload: { id, newText }
});

export const setFilter = (filter) => ({
  type: SET_FILTER,
  payload: filter
});





