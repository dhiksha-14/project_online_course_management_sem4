import { useContext, useState } from "react";
import { CourseContext } from "../context/CourseContext";
import "../styles/dashboard.css";

const StudentDashboard = () => {
  const { state, dispatch } = useContext(CourseContext);

  const [answers, setAnswers] = useState({});
  const [studentFeedback, setStudentFeedback] = useState({});

  const enrolledCourses = state.courses.filter(
    course => course.enrolledCount > 0
  );

  return (
    <div className="container" style={{
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '20px',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f8f9fa',
      minHeight: '100vh'
    }}>
      <h2 style={{
        color: '#2c3e50',
        textAlign: 'center',
        marginBottom: '40px',
        fontSize: '2.5rem',
        fontWeight: '700',
        borderBottom: '4px solid #e74c3c',
        paddingBottom: '15px',
        background: 'linear-gradient(135deg, #e74c3c, #c0392b)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text'
      }}>Student Dashboard</h2>

      {enrolledCourses.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '60px 20px',
          backgroundColor: 'white',
          borderRadius: '15px',
          boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
          marginTop: '30px'
        }}>
          <div style={{
            fontSize: '4rem',
            marginBottom: '20px'
          }}>📚</div>
          <h3 style={{
            color: '#7f8c8d',
            fontSize: '1.5rem',
            marginBottom: '10px'
          }}>No Courses Enrolled</h3>
          <p style={{
            color: '#95a5a6',
            fontSize: '16px'
          }}>Enroll in courses to start your learning journey!</p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gap: '25px',
          gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))'
        }}>
          {enrolledCourses.map(course => (
            <div key={course.id} className="card" style={{
              backgroundColor: '#ffffff',
              padding: '30px',
              borderRadius: '15px',
              boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
              border: '1px solid #e8e8e8',
              transition: 'all 0.3s ease',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseOver={e => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.15)';
            }}
            onMouseOut={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
            }}>
              <div style={{
                position: 'absolute',
                top: '0',
                left: '0',
                right: '0',
                height: '5px',
                background: 'linear-gradient(90deg, #e74c3c, #f39c12, #2ecc71, #3498db)',
                borderRadius: '15px 15px 0 0'
              }}></div>
              
              <h3 style={{
                color: '#2c3e50',
                marginBottom: '20px',
                fontSize: '1.8rem',
                fontWeight: '600',
                borderLeft: '4px solid #e74c3c',
                paddingLeft: '15px',
                marginTop: '10px'
              }}>{course.title}</h3>
              
              <div style={{
                display: 'flex',
                gap: '20px',
                marginBottom: '25px',
                flexWrap: 'wrap'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: '#f8f9fa',
                  padding: '10px 15px',
                  borderRadius: '8px',
                  border: '1px solid #e9ecef'
                }}>
                  <span style={{
                    backgroundColor: '#3498db',
                    color: 'white',
                    padding: '6px 10px',
                    borderRadius: '50%',
                    marginRight: '10px',
                    fontSize: '14px'
                  }}>📚</span>
                  <span style={{
                    color: '#555',
                    fontWeight: '500'
                  }}>Lessons: {course.lessons}</span>
                </div>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: '#f8f9fa',
                  padding: '10px 15px',
                  borderRadius: '8px',
                  border: '1px solid #e9ecef'
                }}>
                  <span style={{
                    backgroundColor: course.active ? '#27ae60' : '#e74c3c',
                    color: 'white',
                    padding: '6px 10px',
                    borderRadius: '50%',
                    marginRight: '10px',
                    fontSize: '14px'
                  }}>⚡</span>
                  <span style={{
                    color: course.active ? '#27ae60' : '#e74c3c',
                    fontWeight: '600'
                  }}>Status: {course.active ? "Active" : "Inactive"}</span>
                </div>
              </div>

              {/* ================= ASSIGNMENTS ================= */}
              <div style={{
                backgroundColor: '#f8f9fa',
                padding: '20px',
                borderRadius: '10px',
                border: '1px solid #e9ecef',
                marginBottom: '20px'
              }}>
                <h4 style={{
                  color: '#34495e',
                  marginBottom: '20px',
                  fontSize: '1.3rem',
                  borderLeft: '4px solid #f39c12',
                  paddingLeft: '12px'
                }}>Assignments</h4>

                {course.assignments.length === 0 ? (
                  <p style={{
                    color: '#6c757d',
                    fontStyle: 'italic',
                    textAlign: 'center',
                    padding: '20px',
                    backgroundColor: 'white',
                    borderRadius: '8px',
                    margin: '0'
                  }}>No assignments yet</p>
                ) : (
                  course.assignments.map((a, index) => {
                    const key = `${course.id}-${index}`;

                    return (
                      <div key={`${course.id}-${index}`} className="assignment-box" style={{
                        backgroundColor: 'white',
                        padding: '20px',
                        borderRadius: '10px',
                        marginBottom: '15px',
                        border: '1px solid #dee2e6',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
                      }}>
                        <p style={{
                          margin: '0 0 15px 0',
                          fontWeight: '600',
                          color: '#2c3e50',
                          fontSize: '16px'
                        }}>
                          📌 {a.title} — <span style={{
                            color: '#e74c3c',
                            backgroundColor: '#fadbd8',
                            padding: '4px 8px',
                            borderRadius: '4px',
                            fontSize: '14px'
                          }}>Due: {a.dueDate || "N/A"}</span>
                        </p>

                        {/* SUBMIT ASSIGNMENT */}
                        {!a.submitted ? (
                          <div style={{
                            marginTop: '15px'
                          }}>
                            <textarea
                              placeholder="Write your answer"
                              value={answers[key] || ""}
                              onChange={e =>
                                setAnswers({
                                  ...answers,
                                  [key]: e.target.value
                                })
                              }
                              style={{
                                width: '100%',
                                padding: '12px 15px',
                                marginBottom: '15px',
                                border: '2px solid #e0e0e0',
                                borderRadius: '8px',
                                fontSize: '14px',
                                minHeight: '100px',
                                resize: 'vertical',
                                outline: 'none',
                                transition: 'border-color 0.3s ease'
                              }}
                              onFocus={e => e.target.style.borderColor = '#3498db'}
                              onBlur={e => e.target.style.borderColor = '#e0e0e0'}
                            />

                            <button
                              onClick={() => {
                                dispatch({
                                  type: "SUBMIT_ASSIGNMENT",
                                  payload: {
                                    courseId: course.id,
                                    assignmentIndex: index
                                  }
                                });

                                setAnswers({ ...answers, [key]: "" });
                              }}
                              style={{
                                backgroundColor: '#3498db',
                                color: 'white',
                                padding: '10px 20px',
                                border: 'none',
                                borderRadius: '6px',
                                fontSize: '14px',
                                fontWeight: '600',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                              }}
                              onMouseOver={e => {
                                e.target.style.backgroundColor = '#2980b9';
                                e.target.style.transform = 'translateY(-2px)';
                              }}
                              onMouseOut={e => {
                                e.target.style.backgroundColor = '#3498db';
                                e.target.style.transform = 'translateY(0)';
                              }}
                            >
                              Submit Assignment
                            </button>
                          </div>
                        ) : (
                          <button
                            disabled
                            style={{
                              backgroundColor: "#27ae60",
                              color: "white",
                              cursor: "not-allowed",
                              padding: '10px 20px',
                              border: 'none',
                              borderRadius: '6px',
                              fontSize: '14px',
                              fontWeight: '600',
                              opacity: '0.8'
                            }}
                          >
                            ✅ Submitted
                          </button>
                        )}

                        {/* FEEDBACK */}
                        {a.submitted && !a.feedback && (
                          <div style={{
                            marginTop: "15px",
                            padding: '15px',
                            backgroundColor: '#f8f9fa',
                            borderRadius: '8px',
                            border: '1px solid #e9ecef'
                          }}>
                            <textarea
                              placeholder="Enter your feedback..."
                              value={studentFeedback[key] || ""}
                              onChange={e =>
                                setStudentFeedback({
                                  ...studentFeedback,
                                  [key]: e.target.value
                                })
                              }
                              style={{
                                width: '100%',
                                padding: '12px 15px',
                                marginBottom: '15px',
                                border: '2px solid #e0e0e0',
                                borderRadius: '8px',
                                fontSize: '14px',
                                minHeight: '80px',
                                resize: 'vertical',
                                outline: 'none',
                                transition: 'border-color 0.3s ease'
                              }}
                              onFocus={e => e.target.style.borderColor = '#f39c12'}
                              onBlur={e => e.target.style.borderColor = '#e0e0e0'}
                            />

                            <button
                              onClick={() => {
                                dispatch({
                                  type: "ADD_STUDENT_FEEDBACK",
                                  payload: {
                                    courseId: course.id,
                                    assignmentIndex: index,
                                    feedback: studentFeedback[key]
                                  }
                                });

                                setStudentFeedback({
                                  ...studentFeedback,
                                  [key]: ""
                                });
                              }}
                              style={{
                                backgroundColor: '#f39c12',
                                color: 'white',
                                padding: '10px 20px',
                                border: 'none',
                                borderRadius: '6px',
                                fontSize: '14px',
                                fontWeight: '600',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                              }}
                              onMouseOver={e => {
                                e.target.style.backgroundColor = '#e67e22';
                                e.target.style.transform = 'translateY(-2px)';
                              }}
                              onMouseOut={e => {
                                e.target.style.backgroundColor = '#f39c12';
                                e.target.style.transform = 'translateY(0)';
                              }}
                            >
                              Submit Feedback
                            </button>
                          </div>
                        )}

                        {a.feedback && (
                          <div style={{
                            marginTop: "15px",
                            padding: '15px',
                            backgroundColor: '#d5f4e6',
                            borderRadius: '8px',
                            border: '1px solid #27ae60'
                          }}>
                            <p style={{
                              color: "#27ae60",
                              margin: '0',
                              fontSize: '14px',
                              fontWeight: '500'
                            }}>
                              📝 Feedback: {a.feedback}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
              
              {/* Progress Section */}
              <div style={{
                backgroundColor: 'white',
                padding: '20px',
                borderRadius: '10px',
                border: '1px solid #e9ecef'
              }}>
                <p style={{
                  color: course.progress === 100 ? "#27ae60" : "#3498db",
                  fontWeight: "bold",
                  fontSize: '16px',
                  marginBottom: '15px',
                  display: 'flex',
                  alignItems: 'center'
                }}>
                  <span style={{
                    backgroundColor: course.progress === 100 ? '#27ae60' : '#3498db',
                    color: 'white',
                    padding: '6px 10px',
                    borderRadius: '50%',
                    marginRight: '10px',
                    fontSize: '14px'
                  }}>📊</span>
                  Progress: {course.progress}%
                </p>

                <div style={{
                  background: "#ecf0f1",
                  height: "12px",
                  borderRadius: "6px",
                  overflow: 'hidden',
                  boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
                }}>
                  <div style={{
                    width: `${course.progress}%`,
                    backgroundColor: course.progress === 100 ? "#27ae60" : "#3498db",
                    height: "12px",
                    borderRadius: "6px",
                    transition: "width 0.5s ease",
                    boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                  }} />
                </div>
                
                <div style={{
                  textAlign: 'center',
                  marginTop: '10px',
                  fontSize: '12px',
                  color: '#7f8c8d'
                }}>
                  {course.progress === 100 ? 'Course Completed! 🎉' : 'Keep Learning! 💪'}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ================= STUDENT PROGRESS REPORT ================= */}
      <hr style={{
        border: 'none',
        height: '2px',
        backgroundColor: '#ecf0f1',
        margin: '40px 0 30px 0'
      }} />
      
      <h2 style={{
        color: '#2c3e50',
        textAlign: 'center',
        marginBottom: '30px',
        fontSize: '2rem',
        fontWeight: '600',
        borderBottom: '3px solid #f39c12',
        paddingBottom: '10px'
      }}>📊 My Progress Report</h2>

      <div style={{
        display: 'grid',
        gap: '20px',
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))'
      }}>
        {enrolledCourses.map(course => {
          const totalAssignments = course.assignments.length;
          const completedAssignments = course.assignments.filter(
            a => a.submitted
          ).length;

          return (
            <div key={course.id} className="card" style={{
              backgroundColor: '#ffffff',
              padding: '25px',
              borderRadius: '12px',
              boxShadow: '0 6px 12px rgba(0,0,0,0.1)',
              border: '1px solid #e8e8e8',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease'
            }}
            onMouseOver={e => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)';
            }}
            onMouseOut={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 6px 12px rgba(0,0,0,0.1)';
            }}>
              <h4 style={{
                color: '#2c3e50',
                marginBottom: '20px',
                fontSize: '1.3rem',
                borderLeft: '4px solid #f39c12',
                paddingLeft: '12px'
              }}>{course.title}</h4>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '15px',
                flexWrap: 'wrap',
                gap: '10px'
              }}>
                <p style={{
                  color: '#555',
                  fontSize: '16px',
                  margin: '0',
                  display: 'flex',
                  alignItems: 'center'
                }}>
                  <span style={{
                    backgroundColor: '#9b59b6',
                    color: 'white',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    marginRight: '8px'
                  }}>📝</span>
                  Assignments: <strong style={{marginLeft: '5px'}}>{completedAssignments} / {totalAssignments}</strong>
                </p>
                
                <p style={{
                  color: course.progress === 100 ? "#27ae60" : "#3498db",
                  fontSize: '16px',
                  margin: '0',
                  fontWeight: "bold",
                  display: 'flex',
                  alignItems: 'center'
                }}>
                  <span style={{
                    backgroundColor: course.progress === 100 ? '#27ae60' : '#3498db',
                    color: 'white',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    marginRight: '8px'
                  }}>📊</span>
                  Progress: {course.progress}%
                </p>
              </div>

              <div style={{
                background: "#ecf0f1",
                height: "12px",
                borderRadius: "6px",
                overflow: 'hidden',
                boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
              }}>
                <div style={{
                  width: `${course.progress}%`,
                  backgroundColor: course.progress === 100 ? "#27ae60" : "#3498db",
                  height: "12px",
                  borderRadius: "6px",
                  transition: 'width 0.5s ease',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }} />
              </div>
              
              <div style={{
                textAlign: 'center',
                marginTop: '10px',
                fontSize: '12px',
                color: '#7f8c8d'
              }}>
                {course.progress === 100 ? 'Excellent Work! 🌟' : course.progress >= 50 ? 'Great Progress! 👍' : 'Keep Going! 💪'}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StudentDashboard;

