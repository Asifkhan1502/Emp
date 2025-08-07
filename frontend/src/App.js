import React, { useState, useEffect } from 'react';
import axios from 'axios';

const App = () => {
  const [data, setData] = useState([]);
  const [emp_name, setEmpName] = useState("");
  const [dept_name, setDeptName] = useState("");
  const [isEditMode, setIsEditMode] = useState(false);
  const [editId, setEditId] = useState(null);

  // Fetch all employees on initial load
  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await axios.get("http://localhost:5000/getAllEmployee");
      setData(response.data.result);
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const employee = { emp_name, dept_name };

    try {
      if (isEditMode) {
        await axios.put(`http://localhost:5000/updateEmployee/${editId}`, employee);
        setIsEditMode(false);
        setEditId(null);
      } else {
        await axios.post("http://localhost:5000/createEmployee", employee);
      }

      setEmpName("");
      setDeptName("");
      fetchEmployees();
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/deleteEmployee/${id}`);
      fetchEmployees();
    } catch (error) {
      console.error("Error deleting employee:", error);
    }
  };

  const handleEdit = (emp) => {
    setEmpName(emp.emp_name);
    setDeptName(emp.dept_name);
    setIsEditMode(true);
    setEditId(emp.id);
  };

  const handleCancelEdit = () => {
    setEmpName("");
    setDeptName("");
    setIsEditMode(false);
    setEditId(null);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">{isEditMode ? "Update Employee" : "Add New Employee"}</h2>

      <form onSubmit={handleSubmit} className="mb-4">
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Employee Name"
          onChange={(e) => setEmpName(e.target.value)}
          value={emp_name}
          required
        />
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Department Name"
          onChange={(e) => setDeptName(e.target.value)}
          value={dept_name}
          required
        />
        <button type="submit" className="btn btn-primary me-2">
          {isEditMode ? "Update" : "Add"} Employee
        </button>
        {isEditMode && (
          <button type="button" className="btn btn-secondary" onClick={handleCancelEdit}>
            Cancel
          </button>
        )}
      </form>

      <h2>Employees List</h2>
      <div className="table-responsive">
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Employee Name</th>
              <th>Department</th>
              <th>Update</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {data.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.emp_name}</td>
                <td>{emp.dept_name}</td>
                <td>
                  <button
                    className="btn btn-warning btn-sm"
                    onClick={() => handleEdit(emp)}
                  >
                    Edit
                  </button>
                </td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(emp.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default App;
