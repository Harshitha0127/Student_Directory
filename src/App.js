import { useState } from "react";
import Student from "./Student.jsx";

function App() {
  const students = [
    { name: "harshitha", branch: "MCA", year: "2nd year" },
    { name: "meghana", branch: "MBA", year: "2nd year" },
    { name: "sanjana", branch: "MCA", year: "2nd year" },
    { name: "nithya", branch: "MBA", year: "2nd year" },
    { name: "poorvi", branch: "MCA", year: "2nd year" },
    { name: "ritu", branch: "MCA", year: "2nd year" },
    { name: "Bindhu", branch: "MTech", year: "2nd year" },
    { name: "keenu", branch: "MTech", year: "2nd year" },
    { name: "sahana", branch: "MTech", year: "2nd year" },
  ];

  const [branchFilter, setBranchFilter] = useState("ALL");

  const filteredStudents =
    branchFilter === "ALL"
      ? students
      : students.filter((student) => student.branch === branchFilter);

  return (
    <>
      <h2 className="heading">Student Directory</h2>
      <div className="buttons">
        <button onClick={() => setBranchFilter("ALL")}>ALL</button>

        <button onClick={() => setBranchFilter("MCA")}>MCA</button>

        <button onClick={() => setBranchFilter("MBA")}>MBA</button>

        <button onClick={() => setBranchFilter("MTech")}>MTech</button>
      </div>

      <div className="student-container">
        {filteredStudents.map((student, index) => (
          <Student
            name={student.name}
            branch={student.branch}
            year={student.year}
          />
        ))}
      </div>
    </>
  );
}
export default App;
