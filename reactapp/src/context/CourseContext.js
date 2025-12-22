// src/context/CourseContext.js
import React, { createContext, useState } from "react";

export const CourseContext = createContext();

export const CourseProvider = ({ children }) => {
  const [courses, setCourses] = useState([]);

  const addCourse = (course) => {
    setCourses((prev) => [...prev, course]);
  };

  const updateCourseStatus = (id, status) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status } : c))
    );
  };

  return (
    <CourseContext.Provider
      value={{ courses, addCourse, updateCourseStatus }}
    >
      {children}
    </CourseContext.Provider>
  );
};

