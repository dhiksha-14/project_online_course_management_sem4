// src/components/CourseDetails.js
import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { CourseContext } from "../context/CourseContext";
import CourseStatus from "./CourseStatus";

const CourseDetails = () => {
  const { id } = useParams();
  const { courses } = useContext(CourseContext);

  const course = courses.find((c) => c.id === id);

  if (!course) {
    return (
      <div style={{ padding: "1rem" }}>
        <h2>Course Details</h2>
        <p>Course not found.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Course Details</h2>
      <p>
        <strong>Name:</strong> {course.name}
      </p>
      <p>
        <strong>Duration:</strong> {course.duration}
      </p>
      <CourseStatus course={course} />
    </div>
  );
};

export default CourseDetails;

