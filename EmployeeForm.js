import React, { useState } from 'react';
import './EmployeeForm.css';

function EmployeeForm() {
  const [employees, setEmployees] = useState([]);
  const [nextId, setNextId] = useState(1); // Track the next ID to be assigned
  const [formData, setFormData] = useState({
    name: '',
    profession: '',
    age: ''
  });
  const [message, setMessage] = useState({ text: '', type: '' });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.profession || !formData.age) {
      setMessage({
        text: 'Error : Please Make sure All the fields are filled before adding in an employee !',
        type: 'error'
      });
      return;
    }

    // Create new employee with sequential ID
    const newEmployee = {
      id: nextId,  // Use the current nextId value
      ...formData
    };

    setEmployees([...employees, newEmployee]);
    setNextId(nextId + 1); // Increment the nextId for the next employee
    setMessage({
      text: 'Success : Employee Added!',
      type: 'success'
    });

    setFormData({
      name: '',
      profession: '',
      age: ''
    });
  };

  const handleDelete = (id) => {
    setEmployees(employees.filter(emp => emp.id !== id));
  };

  return (
    <div className="container">
      <h2>New Employees</h2>
      <div className="form-container">
        <div className="input-row">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Enter Name"
          />
          <input
            type="text"
            name="profession"
            value={formData.profession}
            onChange={handleInputChange}
            placeholder="Enter Profession"
          />
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleInputChange}
            placeholder="Enter Age"
          />

        </div>
        <button onClick={handleSubmit} className="add-btn">Add User</button>
      </div>

      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      <div className="employees-section">
        <h3>Added Employees</h3>
        {employees.length === 0 ? (
          <p>You have 0 Employees</p>
        ) : (
          <div className="employees-list">
            {employees.map((employee) => (
              <div key={employee.id} className="employee-card">
                <div className="employee-info">
                  <span>{employee.id}.</span>
                  <span>Name: {employee.name}</span>
                  <span>Profession: {employee.profession}</span>
                  <span>Age: {employee.age}</span>
                </div>
                <button 
                  onClick={() => handleDelete(employee.id)}
                  className="delete-btn"
                >
                  Delete User
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default EmployeeForm;
