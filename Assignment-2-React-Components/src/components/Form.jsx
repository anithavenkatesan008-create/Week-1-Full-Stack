
import { useState } from "react";
import Button from "./Button";

function Form({ onAddStudent }) {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [year, setYear] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !course || !year) {
      alert("Please fill all fields");
      return;
    }

    onAddStudent({ name, course, year });

    setName("");
    setCourse("");
    setYear("");
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <h2>Add New Student</h2>

      <input
        type="text"
        placeholder="Enter student name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Enter course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />

      <input
        type="text"
        placeholder="Enter year"
        value={year}
        onChange={(e) => setYear(e.target.value)}
      />

      <Button text="Add Student" />
    </form>
  );
}

export default Form;
