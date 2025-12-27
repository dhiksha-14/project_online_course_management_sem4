import { createContext, useReducer } from "react";

export const CourseContext = createContext();

const initialState = {
  courses: [
    {
      id: 1,
      title: "React Basics",
      lessons: 5,
      enrolled: false,
      enrolledCount: 0,
      active: false,
      assignments: [],
      progress: 0
    },
    {
      id: 2,
      title: "JavaScript Fundamentals",
      lessons: 8,
      enrolled: false,
      enrolledCount: 0,
      active: false,
      assignments: [],
      progress: 0
    }
  ]
};

const reducer = (state, action) => {
  switch (action.type) {

    // 1️⃣ CREATE COURSE
    case "ADD_COURSE":
      return {
        ...state,
        courses: [...state.courses, action.payload]
      };

    // 1️⃣ DELETE COURSE
    case "DELETE_COURSE":
      return {
        ...state,
        courses: state.courses.filter(c => c.id !== action.payload)
      };

    // 2️⃣ STUDENT ENROLLMENT
    case "ENROLL":
      return {
        ...state,
        courses: state.courses.map(course =>
          course.id === action.payload
            ? {
                ...course,
                enrolled: true,
                enrolledCount: 1,
                active: true
              }
            : course
        )
      };

   case "ADD_ASSIGNMENT": {
  const { courseId, assignment } = action.payload;

  return {
    ...state,
    courses: state.courses.map(course => {
      if (course.id !== courseId) return course;

      const updatedAssignments = [
        ...course.assignments,
        {
          ...assignment,
          submitted: false,
          feedback: ""
        }
      ];

      const total = updatedAssignments.length;
      const completed = updatedAssignments.filter(a => a.submitted).length;

      const progress =
        total === 0 ? 0 : Math.round((completed / total) * 100);

      return {
        ...course,
        assignments: updatedAssignments,
        progress
      };
    })
  };
}


case "ADD_STUDENT_FEEDBACK":
  return {
    ...state,
    courses: state.courses.map(course =>
      course.id === action.payload.courseId
        ? {
            ...course,
            assignments: course.assignments.map((a, index) =>
              index === action.payload.assignmentIndex
                ? { ...a, feedback: action.payload.feedback }
                : a
            )
          }
        : course
    )
  };

case "SUBMIT_ASSIGNMENT": {
  const { courseId, assignmentIndex } = action.payload;

  return {
    ...state,
    courses: state.courses.map(course => {
      if (course.id !== courseId) return course;

      const updatedAssignments = course.assignments.map((a, i) =>
        i === assignmentIndex ? { ...a, submitted: true } : a
      );

      const total = updatedAssignments.length;
      const completed = updatedAssignments.filter(a => a.submitted).length;

      const progress =
        total === 0 ? 0 : Math.round((completed / total) * 100);

      return {
        ...course,
        assignments: updatedAssignments,
        progress
      };
    })
  };
}
  //PROGRESS TRACKING
    case "UPDATE_PROGRESS":
      return {
        ...state,
        courses: state.courses.map(course =>
          course.id === action.payload.courseId
            ? { ...course, progress: action.payload.progress }
            : course
        )
      };

    default:
      return state;
  }
};

export const CourseProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <CourseContext.Provider value={{ state, dispatch }}>
      {children}
    </CourseContext.Provider>
  );
};

