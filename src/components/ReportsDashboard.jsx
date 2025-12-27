import { useContext } from "react";
import { CourseContext } from "../context/CourseContext";

const ReportsDashboard = () => {
  const { state } = useContext(CourseContext);

  return (
    <div className="container">
      <h2>Reports</h2>

      {state.courses.map(course => (
        <div key={course.id} className="card">
          <h3>{course.title}</h3>
          <p>Students Enrolled: {course.enrolledCount}</p>
          <p>Average Progress: {course.progress}%</p>
        </div>
      ))}
    </div>
  );
};

export default ReportsDashboard;

