import { useContext, useState } from "react";
import { CourseContext } from "../context/CourseContext";

const CourseDetails = ({ courseId }) => {
  const { state } = useContext(CourseContext);
  const [hoveredAssignment, setHoveredAssignment] = useState(null);

  const course = state.courses.find(c => c.id === Number(courseId));

  if (!course) return null;

  return (
    <div className="card" style={{
      background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
      border: 'none',
      borderRadius: '20px',
      padding: '40px',
      boxShadow: '0 15px 35px rgba(0,0,0,0.1)'
    }}>
      <h3 style={{
        color: '#2c3e50',
        fontSize: '2rem',
        fontWeight: '700',
        marginBottom: '30px',
        textAlign: 'center',
        background: 'linear-gradient(135deg, #6b7280, #4b5563)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text'
      }}>📋 Course Assignments</h3>

      {course.assignments.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: '60px 20px',
          background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          borderRadius: '15px',
          color: 'white'
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '20px' }}>📝</div>
          <h4 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>No Assignments Yet</h4>
          <p style={{ fontSize: '16px', opacity: 0.9 }}>New assignments will appear here soon!</p>
        </div>
      )}

      <div style={{
        display: 'grid',
        gap: '20px',
        marginTop: '20px'
      }}>
        {course.assignments.map((assign, index) => (
          <div
            key={assign.id}
            style={{
              background: hoveredAssignment === index 
                ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                : 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
              padding: '25px',
              borderRadius: '15px',
              border: hoveredAssignment === index ? 'none' : '2px solid #e1e8ed',
              boxShadow: hoveredAssignment === index 
                ? '0 15px 35px rgba(102, 126, 234, 0.3)'
                : '0 5px 15px rgba(0,0,0,0.08)',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              transform: hoveredAssignment === index ? 'translateY(-5px)' : 'translateY(0)',
              color: hoveredAssignment === index ? 'white' : '#2c3e50'
            }}
            onMouseEnter={() => setHoveredAssignment(index)}
            onMouseLeave={() => setHoveredAssignment(null)}
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '15px'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '15px'
              }}>
                <div style={{
                  fontSize: '2rem',
                  filter: hoveredAssignment === index ? 'brightness(1.2)' : 'none'
                }}>📌</div>
                <div>
                  <h4 style={{
                    margin: '0 0 5px 0',
                    fontSize: '1.3rem',
                    fontWeight: '600'
                  }}>{assign.title}</h4>
                  <p style={{
                    margin: 0,
                    fontSize: '16px',
                    opacity: hoveredAssignment === index ? 0.9 : 0.7
                  }}>📅 Deadline: {assign.deadline}</p>
                </div>
              </div>
              <div style={{
                background: hoveredAssignment === index 
                  ? 'rgba(255,255,255,0.2)'
                  : 'linear-gradient(135deg, #667eea, #764ba2)',
                color: hoveredAssignment === index ? 'white' : 'white',
                padding: '8px 16px',
                borderRadius: '20px',
                fontSize: '14px',
                fontWeight: '600'
              }}>
                View Details
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseDetails;

