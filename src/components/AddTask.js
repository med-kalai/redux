import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/action";

const AddTask = () => {
    const [taskText, setTaskText] = useState('');
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (taskText.trim()) {
            dispatch(addTask(taskText));
            setTaskText('');
        }
    };

    return (
        <form onSubmit={handleSubmit} style={Styles.form}>
            <input
                type="text"
                value={taskText}
                onChange={(e) => setTaskText(e.target.value)}
                placeholder="Enter a new task"
                style={Styles.input}
            />
            <button type="submit" style={Styles.button}>
                Add Task
            </button>
        </form>
    );
};

const Styles = {
    form: {
        display: 'flex',
        marginBottom: '20px',
        gap: '10px'
    },
    input: {
        flex: 1,
        padding: '10px',
        fontSize: '16px',
        border: '1px solid #ddd',
        borderRadius: '4px'
    },
    button: {
        padding: '10px 20px',
        background: '#007bff',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer'
    }
};

export default AddTask;