
import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Card from "./components/Card";
import Form from "./components/Form";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Anitha", course: "CSE", year: "2nd Year" },
    { id: 2, name: "Priya", course: "IT", year: "3rd Year" }
  ]);

  // Add a new student
  const handleAddStudent = (student) => {
    setStudents((previousStudents) => [
      ...previousStudents,
      { ...student, id: Date.now() }
    ]);
  };

  return (
    <div className="app">
      <Header />

      <main className="container">
        <Form onAddStudent={handleAddStudent} />

        <h2>Student Details</h2>

        <div className="card-container">
          {students.map((student) => (
            <Card
              key={student.id}
              name={student.name}
              course={student.course}
              year={student.year}
            />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
