import { useContext } from "react";
import { CourseContext } from "../context/CourseContext";

const AssignmentList = ({ courseId }) => {
  const { state, dispatch } = useContext(CourseContext);

  const course = state.courses.find(c => c.id === courseId);

  return (
    <div>
      <h3>Assignments</h3>

      {course.assignments.map(a => (
        <div key={a.id}>
          <p>{a.title}</p>
          <p>Status: {a.submitted ? "Submitted" : "Pending"}</p>

          {!a.submitted && (
            <button
              onClick={() =>
                dispatch({
                  type: "SUBMIT_ASSIGNMENT",
                  payload: { courseId, assignmentId: a.id }
                })
              }
            >
              Submit
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default AssignmentList;

