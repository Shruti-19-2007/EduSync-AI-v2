import FaceAttendance from "../components/FaceAttendance";

import AttendanceChart from "../components/AttendanceChart";

import { db } from "../firebase";

import { collection, addDoc, getDocs } from "firebase/firestore";

import { useState } from "react";

import { useEffect } from "react";

export default function AttendancePage() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      status: "Present",
    },

    {
      id: 2,
      name: "Priya Patel",
      status: "Absent",
    },

    {
      id: 3,
      name: "Aman Verma",
      status: "Present",
    },

    {
      id: 4,
      name: "Sneha Joshi",
      status: "Present",
    },
  ]);

  const [newStudent, setNewStudent] = useState("");

  const [searchTerm, setSearchTerm] = useState("");

  const [editingId, setEditingId] = useState(null);

  const [editedName, setEditedName] = useState("");

  // Toggle Attendance
  const toggleAttendance = (id) => {
    const updatedStudents = students.map((student) => {
      if (student.id === id) {
        return {
          ...student,

          status: student.status === "Present" ? "Absent" : "Present",
        };
      }

      return student;
    });

    setStudents(updatedStudents);
  };

  // Add Student
  const addStudent = async () => {
    if (newStudent.trim() === "") {
      return;
    }

    const student = {
      name: newStudent,
      status: "Present",
    };

    try {
      await addDoc(collection(db, "students"), student);

      setStudents([
        ...students,
        {
          id: students.length + 1,
          ...student,
        },
      ]);

      setNewStudent("");
    } catch (error) {
      console.log(error);
    }
  };

  //Delete student
  const deleteStudent = (id) => {
    const updatedStudents = students.filter((student) => student.id !== id);

    setStudents(updatedStudents);
  };

  //Edit student
  const startEditing = (student) => {
    setEditingId(student.id);

    setEditedName(student.name);
  };

  const saveStudent = (id) => {
    const updatedStudents = students.map((student) => {
      if (student.id === id) {
        return {
          ...student,
          name: editedName,
        };
      }

      return student;
    });

    setStudents(updatedStudents);

    setEditingId(null);

    setEditedName("");
  };

  const totalStudents = students.length;

  const presentStudents = students.filter(
    (student) => student.status === "Present"
  ).length;

  const absentStudents = students.filter(
    (student) => student.status === "Absent"
  ).length;

  const attendancePercentage = (
    (presentStudents / totalStudents) *
    100
  ).toFixed(1);

  useEffect(() => {
    const fetchStudents = async () => {
      const querySnapshot = await getDocs(collection(db, "students"));

      const studentData = querySnapshot.docs.map((doc, index) => ({
        id: index + 1,

        ...doc.data(),
      }));

      setStudents(studentData);
    };

    fetchStudents();
  }, []);


  return (
    <div style={styles.container}>
      <h1>Attendance Management</h1>
  
      <FaceAttendance />
  
      {/* Attendance percentage */}
      <div style={styles.analyticsContainer}>
        <div style={styles.analyticsCard}>
          <h3>Total Students</h3>
          <p>{totalStudents}</p>
        </div>
  
        <div style={styles.analyticsCard}>
          <h3>Present</h3>
          <p>{presentStudents}</p>
        </div>
  
        <div style={styles.analyticsCard}>
          <h3>Absent</h3>
          <p>{absentStudents}</p>
        </div>
  
        <div style={styles.analyticsCard}>
          <h3>Attendance %</h3>
          <p>{attendancePercentage}%</p>
        </div>
      </div>
  
      {/* Add Student Form */}
      <div style={styles.formContainer}>
        <input
          type="text"
          placeholder="Enter student name"
          value={newStudent}
          onChange={(e) => setNewStudent(e.target.value)}
          style={styles.input}
        />
  
        <button style={styles.addButton} onClick={addStudent}>
          Add Student
        </button>
      </div>
  
      <input
        type="text"
        placeholder="Search student..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={styles.searchInput}
      />
  
      {/* Attendance Table */}
  
      {/* Keep your complete table code here */}
  
      <AttendanceChart
        present={presentStudents}
        absent={absentStudents}
      />
    </div>
  );
      {/* Attendance percentage */}
      <div style={styles.analyticsContainer}>
        <div style={styles.analyticsCard}>
          <h3>Total Students</h3>
          <p>{totalStudents}</p>
        </div>

        <div style={styles.analyticsCard}>
          <h3>Present</h3>
          <p>{presentStudents}</p>
        </div>

        <div style={styles.analyticsCard}>
          <h3>Absent</h3>
          <p>{absentStudents}</p>
        </div>

        <div style={styles.analyticsCard}>
          <h3>Attendance %</h3>
          <p>{attendancePercentage}%</p>
        </div>
      </div>
      {/* Add Student Form */}
      <div style={styles.formContainer}>
        <input
          type="text"
          placeholder="Enter student name"
          value={newStudent}
          onChange={(e) => setNewStudent(e.target.value)}
          style={styles.input}
        />

        <button style={styles.addButton} onClick={addStudent}>
          Add Student
        </button>
      </div>
      <input
        type="text"
        placeholder="Search student..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={styles.searchInput}
      />
      {/* Attendance Table */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>ID</th>

            <th style={styles.th}>Student Name</th>

            <th style={styles.th}>Status</th>

            <th style={styles.th}>Action</th>

            <th style={styles.th}>Delete</th>

            <th style={styles.th}>Edit</th>
          </tr>
        </thead>

        <tbody>
          {students
            .filter((student) =>
              student.name.toLowerCase().includes(searchTerm.toLowerCase())
            )

            .map((student) => (
              <tr key={student.id}>
                <td style={styles.td}>{student.id}</td>

                <td style={styles.td}>
                  {editingId === student.id ? (
                    <input
                      type="text"
                      value={editedName}
                      onChange={(e) => setEditedName(e.target.value)}
                      style={styles.editInput}
                    />
                  ) : (
                    student.name
                  )}
                </td>

                <td
                  style={{
                    ...styles.td,

                    color: student.status === "Present" ? "green" : "red",

                    fontWeight: "bold",
                  }}
                >
                  {student.status}
                </td>

                <td style={styles.td}>
                  <button
                    style={styles.button}
                    onClick={() => toggleAttendance(student.id)}
                  >
                    Toggle Status
                  </button>
                </td>

                <td style={styles.td}>
                  <button
                    style={styles.deleteButton}
                    onClick={() => deleteStudent(student.id)}
                  >
                    Delete
                  </button>
                </td>
                <td style={styles.td}>
                  {editingId === student.id ? (
                    <button
                      style={styles.saveButton}
                      onClick={() => saveStudent(student.id)}
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      style={styles.editButton}
                      onClick={() => startEditing(student)}
                    >
                      Edit
                    </button>
                  )}
                </td>
              </tr>
            ))}
        </tbody>
      </table>
      <AttendanceChart present={presentStudents} absent={absentStudents} />
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px",
  },

  th: {
    border: "1px solid #ccc",
    padding: "12px",
    backgroundColor: "#1565c0",
    color: "white",
  },

  td: {
    border: "1px solid #ccc",
    padding: "12px",
  },

  button: {
    padding: "8px 14px",
    backgroundColor: "#1565c0",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },

  formContainer: {
    marginTop: "20px",
    marginBottom: "20px",
    display: "flex",
    gap: "10px",
  },

  input: {
    padding: "10px",
    width: "250px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },

  addButton: {
    padding: "10px 15px",
    backgroundColor: "green",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },

  deleteButton: {
    padding: "8px 14px",
    backgroundColor: "red",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },

  searchInput: {
    padding: "10px",
    width: "300px",
    marginBottom: "20px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },

  editButton: {
    padding: "8px 14px",
    backgroundColor: "orange",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },

  saveButton: {
    padding: "8px 14px",
    backgroundColor: "green",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },

  editInput: {
    padding: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },

  analyticsContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "20px",
    marginTop: "20px",
    marginBottom: "30px",
  },

  analyticsCard: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0px 0px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
};
