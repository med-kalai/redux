import { createStore } from 'redux';
import todoReducer from './reducer';

const store = createStore(
  todoReducer,
  window._REDUX_DEVTOOLS_EXTENSION_ && window._REDUX_DEVTOOLS_EXTENSION_()
);

export default store;



