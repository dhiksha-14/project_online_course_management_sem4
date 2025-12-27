import { useContext, useState } from "react";
import { CourseContext } from "../context/CourseContext";
import "./InstructorDashboard.css";

const InstructorDashboard = () => {
  const { state, dispatch } = useContext(CourseContext);

  // Course creation
  const [title, setTitle] = useState("");
  const [lessons, setLessons] = useState("");

  // Assignment creation
  const [selectedCourse, setSelectedCourse] = useState("");
  const [assignmentTitle, setAssignmentTitle] = useState("");
  const [dueDate, setDueDate] = useState("");

  const addCourse = () => {
    if (!title || !lessons) return;

    dispatch({
      type: "ADD_COURSE",
      payload: {
        id: Date.now(),
        title,
        lessons: Number(lessons),
        assignments: [],
        enrolledCount: 0,
        active: true,
        progress: 0
      }
    });

    setTitle("");
    setLessons("");
  };

  const addAssignment = () => {
    if (!selectedCourse || !assignmentTitle || !dueDate) {
      alert("Fill all assignment details");
      return;
    }

    dispatch({
      type: "ADD_ASSIGNMENT",
      payload: {
        courseId: Number(selectedCourse),
        assignment: {
          title: assignmentTitle,
          dueDate,
          submitted: false,
          feedback: ""
        }
      }
    });

    setAssignmentTitle("");
    setDueDate("");
  };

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
        marginBottom: '30px',
        fontSize: '2.2rem',
        fontWeight: '600',
        borderBottom: '3px solid #3498db',
        paddingBottom: '10px'
      }}>Instructor Dashboard</h2>

      {/* ADD COURSE */}
      <div style={{
        backgroundColor: '#ffffff',
        padding: '25px',
        borderRadius: '10px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        marginBottom: '25px'
      }}>
        <h3 style={{
          color: '#34495e',
          marginBottom: '20px',
          fontSize: '1.4rem'
        }}>Create New Course</h3>
        
        <input
          type="text"
          placeholder="Course Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          style={{
            width: '100%',
            padding: '12px 15px',
            marginBottom: '15px',
            border: '2px solid #e0e0e0',
            borderRadius: '8px',
            fontSize: '16px',
            transition: 'border-color 0.3s ease',
            outline: 'none'
          }}
          onFocus={e => e.target.style.borderColor = '#3498db'}
          onBlur={e => e.target.style.borderColor = '#e0e0e0'}
        />

        <input
          type="number"
          placeholder="Number of Lessons"
          value={lessons}
          onChange={e => setLessons(e.target.value)}
          style={{
            width: '100%',
            padding: '12px 15px',
            marginBottom: '20px',
            border: '2px solid #e0e0e0',
            borderRadius: '8px',
            fontSize: '16px',
            transition: 'border-color 0.3s ease',
            outline: 'none'
          }}
          onFocus={e => e.target.style.borderColor = '#3498db'}
          onBlur={e => e.target.style.borderColor = '#e0e0e0'}
        />

        <button onClick={addCourse} style={{
          backgroundColor: '#3498db',
          color: 'white',
          padding: '12px 30px',
          border: 'none',
          borderRadius: '8px',
          fontSize: '16px',
          fontWeight: '600',
          cursor: 'pointer',
          transition: 'background-color 0.3s ease, transform 0.2s ease',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}
        onMouseOver={e => {
          e.target.style.backgroundColor = '#2980b9';
          e.target.style.transform = 'translateY(-2px)';
        }}
        onMouseOut={e => {
          e.target.style.backgroundColor = '#3498db';
          e.target.style.transform = 'translateY(0)';
        }}>Add Course</button>
      </div>

      <hr style={{
        border: 'none',
        height: '2px',
        backgroundColor: '#ecf0f1',
        margin: '30px 0'
      }} />

      {/* ASSIGN ASSIGNMENT */}
      <div style={{
        backgroundColor: '#ffffff',
        padding: '25px',
        borderRadius: '10px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        marginBottom: '25px'
      }}>
        <h3 style={{
          color: '#34495e',
          marginBottom: '20px',
          fontSize: '1.4rem'
        }}>Assign Assignment</h3>

        <select onChange={e => setSelectedCourse(e.target.value)} style={{
          width: '100%',
          padding: '12px 15px',
          marginBottom: '15px',
          border: '2px solid #e0e0e0',
          borderRadius: '8px',
          fontSize: '16px',
          backgroundColor: 'white',
          cursor: 'pointer',
          outline: 'none'
        }}>
          <option value="">Select Course</option>
          {state.courses.map(course => (
            <option key={course.id} value={course.id}>
              {course.title}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Assignment Title"
          value={assignmentTitle}
          onChange={e => setAssignmentTitle(e.target.value)}
          style={{
            width: '100%',
            padding: '12px 15px',
            marginBottom: '15px',
            border: '2px solid #e0e0e0',
            borderRadius: '8px',
            fontSize: '16px',
            transition: 'border-color 0.3s ease',
            outline: 'none'
          }}
          onFocus={e => e.target.style.borderColor = '#3498db'}
          onBlur={e => e.target.style.borderColor = '#e0e0e0'}
        />

        <input
          type="date"
          value={dueDate}
          onChange={e => setDueDate(e.target.value)}
          style={{
            width: '100%',
            padding: '12px 15px',
            marginBottom: '20px',
            border: '2px solid #e0e0e0',
            borderRadius: '8px',
            fontSize: '16px',
            transition: 'border-color 0.3s ease',
            outline: 'none'
          }}
          onFocus={e => e.target.style.borderColor = '#3498db'}
          onBlur={e => e.target.style.borderColor = '#e0e0e0'}
        />

        <button onClick={addAssignment} style={{
          backgroundColor: '#27ae60',
          color: 'white',
          padding: '12px 30px',
          border: 'none',
          borderRadius: '8px',
          fontSize: '16px',
          fontWeight: '600',
          cursor: 'pointer',
          transition: 'background-color 0.3s ease, transform 0.2s ease',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}
        onMouseOver={e => {
          e.target.style.backgroundColor = '#229954';
          e.target.style.transform = 'translateY(-2px)';
        }}
        onMouseOut={e => {
          e.target.style.backgroundColor = '#27ae60';
          e.target.style.transform = 'translateY(0)';
        }}>Assign</button>
      </div>

      <hr style={{
        border: 'none',
        height: '2px',
        backgroundColor: '#ecf0f1',
        margin: '30px 0'
      }} />

      {/* COURSE LIST + FEEDBACK */}
      <div style={{
        display: 'grid',
        gap: '20px',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))'
      }}>
        {state.courses.map(course => (
          <div key={course.id} className="card" style={{
            backgroundColor: '#ffffff',
            padding: '25px',
            borderRadius: '12px',
            boxShadow: '0 6px 12px rgba(0,0,0,0.1)',
            border: '1px solid #e8e8e8',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease'
          }}
          onMouseOver={e => {
            e.currentTarget.style.transform = 'translateY(-5px)';
            e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)';
          }}
          onMouseOut={e => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 6px 12px rgba(0,0,0,0.1)';
          }}>
            <h3 style={{
              color: '#2c3e50',
              marginBottom: '15px',
              fontSize: '1.5rem',
              borderBottom: '2px solid #3498db',
              paddingBottom: '8px'
            }}>{course.title}</h3>
            
            <p style={{
              color: '#555',
              fontSize: '16px',
              marginBottom: '10px',
              display: 'flex',
              alignItems: 'center'
            }}>
              <span style={{
                backgroundColor: '#3498db',
                color: 'white',
                padding: '4px 8px',
                borderRadius: '4px',
                fontSize: '14px',
                marginRight: '10px'
              }}>📚</span>
              Lessons: {course.lessons}
            </p>
            
            <p style={{
              color: '#555',
              fontSize: '16px',
              marginBottom: '15px',
              display: 'flex',
              alignItems: 'center'
            }}>
              <span style={{
                backgroundColor: '#9b59b6',
                color: 'white',
                padding: '4px 8px',
                borderRadius: '4px',
                fontSize: '14px',
                marginRight: '10px'
              }}>👥</span>
              Enrolled Students: {course.enrolledCount}
            </p>

            <p style={{
              fontSize: '16px',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center'
            }}>
              <span style={{
                backgroundColor: '#34495e',
                color: 'white',
                padding: '4px 8px',
                borderRadius: '4px',
                fontSize: '14px',
                marginRight: '10px'
              }}>📊</span>
              Status:{" "}
              <span
                style={{
                  color: course.enrolledCount > 0 ? "#27ae60" : "#e74c3c",
                  fontWeight: "bold",
                  backgroundColor: course.enrolledCount > 0 ? "#d5f4e6" : "#fadbd8",
                  padding: '4px 12px',
                  borderRadius: '20px',
                  marginLeft: '8px',
                  fontSize: '14px'
                }}
              >
                {course.enrolledCount > 0 ? "Active" : "Inactive"}
              </span>
            </p>

            <h4 style={{
              color: '#34495e',
              marginBottom: '15px',
              fontSize: '1.2rem',
              borderLeft: '4px solid #f39c12',
              paddingLeft: '12px'
            }}>Student Feedback</h4>

            <div style={{
              backgroundColor: '#f8f9fa',
              padding: '15px',
              borderRadius: '8px',
              border: '1px solid #e9ecef'
            }}>
              {course.assignments.length === 0 ? (
                <p style={{
                  color: '#6c757d',
                  fontStyle: 'italic',
                  textAlign: 'center',
                  margin: '0'
                }}>No assignments</p>
              ) : (
                course.assignments.map((a, index) => (
                  <div key={index} style={{
                    backgroundColor: 'white',
                    padding: '12px',
                    borderRadius: '6px',
                    marginBottom: '10px',
                    border: '1px solid #dee2e6',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
                  }}>
                    <p style={{
                      margin: '0 0 8px 0',
                      fontWeight: '600',
                      color: '#2c3e50'
                    }}>📌 {a.title}</p>
                    {a.feedback ? (
                      <p style={{
                        color: "#27ae60",
                        margin: '0',
                        backgroundColor: '#d5f4e6',
                        padding: '8px',
                        borderRadius: '4px',
                        fontSize: '14px'
                      }}>
                        Feedback: {a.feedback}
                      </p>
                    ) : (
                      <p style={{
                        color: "#6c757d",
                        margin: '0',
                        backgroundColor: '#f8f9fa',
                        padding: '8px',
                        borderRadius: '4px',
                        fontSize: '14px',
                        fontStyle: 'italic'
                      }}>
                        No feedback yet
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>

      {/* REPORT */}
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
      }}>📈 Course Performance Report</h2>

      <div style={{
        display: 'grid',
        gap: '20px',
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))'
      }}>
        {state.courses.map(course => (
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
              marginBottom: '15px'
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
                }}>👥</span>
                Total Students: <strong style={{marginLeft: '5px'}}>{course.enrolledCount}</strong>
              </p>
              
              <p style={{
                color: '#555',
                fontSize: '16px',
                margin: '0',
                display: 'flex',
                alignItems: 'center'
              }}>
                <span style={{
                  backgroundColor: '#3498db',
                  color: 'white',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  fontSize: '12px',
                  marginRight: '8px'
                }}>📊</span>
                Progress: <strong style={{marginLeft: '5px'}}>{course.progress}%</strong>
              </p>
            </div>

            <div style={{
              background: "#ecf0f1",
              height: "12px",
              borderRadius: '6px',
              overflow: 'hidden',
              boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
            }}>
              <div
                style={{
                  width: `${course.progress}%`,
                  height: "12px",
                  background: course.progress < 30 ? '#e74c3c' : course.progress < 70 ? '#f39c12' : '#27ae60',
                  borderRadius: '6px',
                  transition: 'width 0.5s ease',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }}
              />
            </div>
            
            <div style={{
              textAlign: 'center',
              marginTop: '10px',
              fontSize: '12px',
              color: '#7f8c8d'
            }}>
              {course.progress < 30 ? 'Needs Improvement' : course.progress < 70 ? 'Good Progress' : 'Excellent Progress'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InstructorDashboard;

