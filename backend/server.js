const express = require("express");
const app = express();
const db = require("./db");
const bodyParser = require("body-parser");
const cors = require('cors');

const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// CRUD APIs for employee

// READ - Get all employees
app.get("/getAllEmployee", (req, res) => {
  const sql = "SELECT * FROM employee";

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error while fetching employee data" });
    }
    return res.status(200).json({ message: "Employee data fetched successfully", result });
  });
});

// CREATE - Add new employee
app.post("/createEmployee", (req, res) => {
  const sql = "INSERT INTO employee(emp_name, dept_name) VALUES (?, ?)";

  const { emp_name, dept_name } = req.body;

  db.query(sql, [emp_name, dept_name], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error while creating employee" });
    }
    return res.status(200).json({ message: "Employee created successfully", emp_name, dept_name });
  });
});

// UPDATE - Update existing employee
app.put("/updateEmployee/:id", (req, res) => {
  const sql = "UPDATE employee SET emp_name = ?, dept_name = ? WHERE id = ?";

  const { id } = req.params;
  const { emp_name, dept_name } = req.body;

  db.query(sql, [emp_name, dept_name, id], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error while updating employee" });
    }
    return res.status(200).json({ message: "Employee updated successfully", emp_name, dept_name });
  });
});

// DELETE - Remove employee
app.delete("/deleteEmployee/:id", (req, res) => {
  const sql = "DELETE FROM employee WHERE id = ?";

  const { id } = req.params;

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error while deleting employee" });
    }
    return res.status(200).json({ message: "Employee deleted successfully", result });
  });
});

app.listen(PORT, () => {
  console.log("Server is running on port", PORT);
});
