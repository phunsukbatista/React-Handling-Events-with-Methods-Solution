import React, { useState } from 'react';
import Task from './Task';

function App() {
  // State to store the list of tasks
  const [tasks, setTasks] = useState([
    { name: 'Task 1', description: 'This is the first task', completed: false },
    { name: 'Task 2', description: 'This is the second task', completed: false },
    { name: 'Task 3', description: 'This is the third task', completed: true }
  ]);

  // State to capture the new task input
  const [newTask, setNewTask] = useState({ name: '', description: '' });

  // Method to handle the form submission and add the new task
  const handleAddTask = (event) => {
    event.preventDefault();  // Prevent form refresh

    if (newTask.name && newTask.description) {
      setTasks([...tasks, { ...newTask, completed: false }]);
      setNewTask({ name: '', description: '' });  // Reset the input fields
    }
  };

  // Method to handle input changes
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setNewTask({ ...newTask, [name]: value });
  };

  return (
    <div>
      <h1>Task List</h1>
      {/* Form to add a new task */}
      <form onSubmit={handleAddTask}>
        <input
          type="text"
          name="name"
          value={newTask.name}
          onChange={handleInputChange}
          placeholder="Task Name"
          required
        />
        <input
          type="text"
          name="description"
          value={newTask.description}
          onChange={handleInputChange}
          placeholder="Task Description"
          required
        />
        <button type="submit">Add Task</button>
      </form>

      {/* Display tasks */}
      {tasks.map((task, index) => (
        <Task key={index} task={task} />
      ))}
    </div>
  );
}

export default App;
