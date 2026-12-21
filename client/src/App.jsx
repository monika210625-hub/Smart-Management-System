import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [student, setStudent] = useState({
    studentId: "",
    name: "",
    email: "",
    course: ""
  });

  const [students, setStudents] = useState([]);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const API = "http://localhost:5000/api/students";

  // Get all students
  const getStudents = async () => {
    try {
      const response = await fetch(API);
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.log("Error fetching students:", error);
    }
  };

  useEffect(() => {
    getStudents();
  }, []);

  // Handle input
  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  // Edit student
  const editStudent = (s) => {
    setEditId(s._id);

    setStudent({
      studentId: s.studentId,
      name: s.name,
      email: s.email,
      course: s.course
    });
  };

  // Add or Update student
  const addStudent = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        editId ? `${API}/${editId}` : API,
        {
          method: editId ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(student)
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(
          editId
            ? "Student updated successfully!"
            : "Student added successfully!"
        );

        setStudent({
          studentId: "",
          name: "",
          email: "",
          course: ""
        });

        setEditId(null);
        getStudents();
      } else {
        alert(data.message || "Operation failed");
      }
    } catch (error) {
      alert("Server connection failed!");
    }
  };

  // Delete student
  const deleteStudent = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      if (response.ok) {
        alert("Student deleted successfully!");
        getStudents();
      } else {
        alert("Delete failed");
      }
    } catch (error) {
      alert("Server connection failed!");
    }
  };

  // Cancel edit
  const cancelEdit = () => {
    setEditId(null);

    setStudent({
      studentId: "",
      name: "",
      email: "",
      course: ""
    });
  };

  // Total unique courses
  const totalCourses = new Set(
    students.map((s) => s.course.toLowerCase())
  ).size;

  // Search students
  const filteredStudents = students.filter((s) =>
    s.studentId.toLowerCase().includes(search.toLowerCase()) ||
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <h1>Smart Student Management System</h1>

      <h2>
        {editId ? "Edit Student" : "Student Registration"}
      </h2>

      {/* Student Form */}
      <form onSubmit={addStudent}>

        <input
          name="studentId"
          placeholder="Student ID"
          value={student.studentId}
          onChange={handleChange}
          required
        />

        <input
          name="name"
          placeholder="Student Name"
          value={student.name}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={student.email}
          onChange={handleChange}
          required
        />

        <input
          name="course"
          placeholder="Course"
          value={student.course}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {editId ? "Update Student" : "Add Student"}
        </button>

        {editId && (
          <button type="button" onClick={cancelEdit}>
            Cancel
          </button>
        )}

      </form>

      {/* Dashboard Cards */}
      <div className="stats-container">

        <div className="stats-card">
          <h3>Total Students</h3>
          <h2>{students.length}</h2>
        </div>

        <div className="stats-card">
          <h3>Total Courses</h3>
          <h2>{totalCourses}</h2>
        </div>

      </div>

      {/* Student Table */}
      <h2>Student List</h2>

      <input
        type="text"
        placeholder="Search by Student ID or Name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredStudents.length === 0 ? (
        <p>No students found.</p>
      ) : (

        <div className="table-container">

          <table>

            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((s) => (

                <tr key={s._id}>

                  <td>{s.studentId}</td>
                  <td>{s.name}</td>
                  <td>{s.email}</td>
                  <td>{s.course}</td>

                  <td>
                    <button onClick={() => editStudent(s)}>
                      Edit
                    </button>

                    <button onClick={() => deleteStudent(s._id)}>
                      Delete
                    </button>
                  </td>

                </tr>

              ))}
            </tbody>

          </table>

        </div>
      )}

    </div>
  );
}

export default App;