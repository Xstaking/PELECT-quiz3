import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTask } from './taskSlice';

function App() {
  const [inputValue, setInputValue] = useState(''); // Only for form control, NOT for storing tasks
  const dispatch = useDispatch();
  
  // Select tasks from Redux state
  const tasks = useSelector((state) => state.tasks.tasks);

  const handleAddTask = () => {
    const trimmed = inputValue.trim();
    
    // Requirement: Prevent adding empty tasks
    if (!trimmed) return;

    // Requirement: Add task to Redux store using dispatch
    dispatch(addTask(trimmed));
    setInputValue(''); // Clear input after adding
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleAddTask();
  };

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', fontFamily: 'sans-serif', padding: '20px' }}>
      <h1>📝 Task Manager</h1>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter a new task..."
          style={{ flex: 1, padding: '10px', fontSize: '16px' }}
        />
        <button 
          type="submit" 
          style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
        >
          Add
        </button>
      </form>

      <h2>Your Tasks ({tasks.length})</h2>
      {tasks.length === 0 ? (
        <p style={{ color: '#888' }}>No tasks added yet.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {tasks.map((task, index) => (
            <li 
              key={index} 
              style={{ 
                padding: '12px', 
                marginBottom: '8px', 
                background: '#f5f5f5', 
                borderRadius: '6px',
                borderLeft: '4px solid #4CAF50'
              }}
            >
              {task}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;