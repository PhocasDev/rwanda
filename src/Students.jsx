
import React from "react";

function Students({ students }) {
    if (!students) return <p>No students found!</p>;
  return (
    <div>
      
      <ul>
        {students.map((name, index) => (
          <li key={index}>{name}</li>
        ))}
      </ul>
    </div>
  );
}

export default Students;

