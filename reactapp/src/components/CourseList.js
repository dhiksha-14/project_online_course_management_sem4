// src/components/CourseList.js
import React, { useContext } from "react";
import { CourseContext } from "../context/CourseContext";
import { Link } from "react-router-dom";

const CourseList = () => {
  const { courses } = useContext(CourseContext);

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Course List</h2>
      {courses.length === 0 && <p>No courses available.</p>}
      <ul>
        {courses.map((course) => (
          <li key={course.id}>
            <Link to={`/courses/${course.id}`}>{course.name}</Link> -{" "}
            {course.duration}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CourseList;

