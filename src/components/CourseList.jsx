import { useContext } from "react";
import { CourseContext } from "../context/CourseContext";
import EnrollmentForm from "./EnrollmentForm";

const CourseList = () => {
  const { state } = useContext(CourseContext);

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
        borderBottom: '4px solid #3498db',
        paddingBottom: '15px',
        background: 'linear-gradient(135deg, #3498db, #2980b9)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text'
      }}>Available Courses</h2>

      <div style={{
        display: 'grid',
        gap: '25px',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        marginTop: '30px'
      }}>
        {state.courses.map(course => (
          <div
            key={course.id}
            className="card"
            style={{
              backgroundColor: '#ffffff',
              marginBottom: "20px",
              padding: "30px",
              borderRadius: '15px',
              boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
              border: '1px solid #e8e8e8',
              transition: 'all 0.3s ease',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseOver={e => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.15)';
              e.currentTarget.style.borderColor = '#3498db';
            }}
            onMouseOut={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
              e.currentTarget.style.borderColor = '#e8e8e8';
            }}
          >
            <div style={{
              position: 'absolute',
              top: '0',
              left: '0',
              right: '0',
              height: '5px',
              background: 'linear-gradient(90deg, #3498db, #2ecc71, #f39c12, #e74c3c)',
              borderRadius: '15px 15px 0 0'
            }}></div>
            
            <h3 style={{
              color: '#2c3e50',
              marginBottom: '20px',
              fontSize: '1.8rem',
              fontWeight: '600',
              borderLeft: '4px solid #3498db',
              paddingLeft: '15px',
              marginTop: '10px'
            }}>{course.title}</h3>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '25px',
              padding: '15px',
              backgroundColor: '#f8f9fa',
              borderRadius: '10px',
              border: '1px solid #e9ecef'
            }}>
              <div style={{
                backgroundColor: '#3498db',
                color: 'white',
                padding: '8px 12px',
                borderRadius: '50%',
                marginRight: '15px',
                fontSize: '18px',
                fontWeight: 'bold',
                minWidth: '40px',
                textAlign: 'center'
              }}>📚</div>
              
              <div>
                <p style={{
                  color: '#555',
                  fontSize: '18px',
                  margin: '0',
                  fontWeight: '500'
                }}>Lessons: <span style={{
                  color: '#3498db',
                  fontWeight: '700',
                  fontSize: '20px'
                }}>{course.lessons}</span></p>
              </div>
            </div>

            <div style={{
              marginTop: "25px",
              padding: '20px',
              backgroundColor: '#f8f9fa',
              borderRadius: '10px',
              border: '1px solid #e9ecef'
            }}>
              <EnrollmentForm courseId={course.id} />
            </div>
          </div>
        ))}
      </div>
      
      {state.courses.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: '60px 20px',
          backgroundColor: 'white',
          borderRadius: '15px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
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
          }}>No Courses Available</h3>
          <p style={{
            color: '#95a5a6',
            fontSize: '16px'
          }}>Check back later for new courses!</p>
        </div>
      )}
    </div>
  );
};

export default CourseList;

