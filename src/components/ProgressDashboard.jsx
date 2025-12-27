import { useContext } from "react";
import { CourseContext } from "../context/CourseContext";

const ProgressDashboard = () => {
  const { state, dispatch } = useContext(CourseContext);

  return (
    <div className="container">
      <h2>Progress Tracking</h2>

      {state.courses.map(course => (
        <div key={course.id} className="card">
          <h3>{course.title}</h3>
          <p>Progress: {course.progress}%</p>

          <button
            onClick={() =>
              dispatch({
                type: "UPDATE_PROGRESS",
                payload: { id: course.id, progress: course.progress + 10 }
              })
            }
          >
            Update Progress
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProgressDashboard;

