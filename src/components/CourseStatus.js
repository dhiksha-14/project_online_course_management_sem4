import { useContext } from "react";
import { CourseContext } from "../context/CourseContext";
import "../styles/dashboard.css";

const CourseStatus = () => {
  const { state } = useContext(CourseContext);

  return (
    <div className="container">
      <h2>Course Status</h2>

      {state.courses.map((course) => (
        <div key={course.id} className="card">
          <h3>{course.title}</h3>

          <p>
            Status:{" "}
            <strong>
              {course.enrolled ? "Enrolled" : "Not Enrolled"}
            </strong>
          </p>

          <p>Lessons: {course.lessons}</p>
        </div>
      ))}
    </div>
  );
};

export default CourseStatus;

