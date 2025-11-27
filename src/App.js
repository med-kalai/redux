
import React from 'react';
import { Provider } from 'react-redux';
import store from './redux/store';
import AddTask from './components/AddTask';
import Filter from './components/Filter';  // ✅ IMPORT FILTER
import TaskList from './components/TaskList';

const App = () => {
  return (
    <Provider store={store}>
      <div style={styles.app}>
        <h1 style={styles.title}>Simple Redux ToDo App</h1>
        <AddTask />
        <Filter />  {/* ✅ ADD FILTER COMPONENT */}
        <TaskList />
      </div>
    </Provider>
  );
};

const styles = {
  app: {
    maxWidth: '600px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif'
  },
  title: {
    textAlign: 'center',
    color: '#333',
    marginBottom: '30px'
  }
};

export default App;




