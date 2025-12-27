import { useState } from "react";
import "../styles/form.css";

const AddCourse = () => {
  const [title, setTitle] = useState("");
  const [lessons, setLessons] = useState("");

  return (
    <div className="container">
      <h2>Course Details</h2>

      <div>
        <label>Course Title</label>
        <input 
          type="text" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter course title"
        />
      </div>

      <div>
        <label>Number of Lessons</label>
        <input 
          type="number" 
          value={lessons} 
          onChange={(e) => setLessons(e.target.value)}
          placeholder="Enter number of lessons"
          min="1"
        />
      </div>
    </div>
  );
};

export default AddCourse;

