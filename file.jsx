import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../styles/Form.module.css";

function StudentForm() {
  const navigate = useNavigate();
  const [student, setStudent] = useState({
    name: "",
    email: "",
    department: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/student-dashboard", { state: student });
  };

  return (
    <div className={styles.container}>
      <h2>Student Details</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          required
          onChange={(e) => setStudent({ ...student, name: e.target.value })}
        />
        <input
          placeholder="Email"
          required
          onChange={(e) => setStudent({ ...student, email: e.target.value })}
        />
        <input
          placeholder="Department"
          required
          onChange={(e) =>
            setStudent({ ...student, department: e.target.value })
          }
        />

        <button type="submit">Enter Dashboard</button>
      </form>
    </div>
  );
}

export default StudentForm;
