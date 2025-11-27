const ADD_TASK = 'ADD_TASK';
const DELETE_TASK = 'DELETE_TASK';
const TOGGLE_TASK = 'TOGGLE_TASK';
const EDIT_TASK = 'EDIT_TASK';
const SET_FILTER = 'SET_FILTER';


const initialState = {
  tasks: [
    { id: 1, text: "Learn React", completed: true },
    { id: 2, text: "Build Redux App", completed: false },
    { id: 3, text: "Add Filter Functionality", completed: false }
  ],
  filter: 'all'  
};

const todoReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TASK:
      return {
        ...state,
        tasks: [...state.tasks, action.payload]
      };

    case DELETE_TASK:
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload)
      };

    case TOGGLE_TASK:
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload
            ? { ...task, completed: !task.completed }
            : task
        )
      };

    case EDIT_TASK:
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id
            ? { ...task, text: action.payload.newText }
            : task
        )
      };

    case SET_FILTER:
      return {
        ...state,
        filter: action.payload  
      };

    default:
      return state;
  }
};

export default todoReducer;



