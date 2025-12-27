import { useContext, useState } from "react";
import { CourseContext } from "../context/CourseContext";
import "../styles/form.css";

const EnrollmentForm = ({ courseId }) => {
  const { dispatch } = useContext(CourseContext);

  const [loading, setLoading] = useState(false);
  const [enrolled, setEnrolled] = useState(false);
  const [hovered, setHovered] = useState(false);

  const handleEnroll = () => {
    setLoading(true);

    setTimeout(() => {
      dispatch({
        type: "ENROLL",
        payload: Number(courseId)
      });

      setEnrolled(true);
      setLoading(false);
    }, 1000);
  };

  const getButtonStyle = () => {
    if (enrolled) {
      return {
        background: 'linear-gradient(135deg, #10b981, #059669)',
        color: 'white',
        cursor: 'not-allowed',
        transform: 'none',
        boxShadow: '0 4px 15px rgba(16, 185, 129, 0.2)'
      };
    }
    
    if (loading) {
      return {
        background: 'linear-gradient(135deg, #f59e0b, #d97706)',
        color: 'white',
        cursor: 'not-allowed',
        transform: 'none',
        boxShadow: '0 4px 15px rgba(245, 158, 11, 0.2)'
      };
    }
    
    return {
      background: hovered 
        ? 'linear-gradient(135deg, #4b5563, #374151)'
        : 'linear-gradient(135deg, #6b7280, #4b5563)',
      color: 'white',
      cursor: 'pointer',
      transform: hovered ? 'translateY(-2px) scale(1.02)' : 'translateY(0) scale(1)',
      boxShadow: hovered 
        ? '0 6px 20px rgba(107, 114, 128, 0.3)'
        : '0 4px 15px rgba(107, 114, 128, 0.2)'
    };
  };

  const getButtonContent = () => {
    if (enrolled) return '✅ Enrolled';
    if (loading) return '⏳ Enrolling...';
    return '🚀 Enroll Now';
  };

  return (
    <button
      onClick={handleEnroll}
      disabled={loading || enrolled}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...getButtonStyle(),
        border: 'none',
        padding: '15px 30px',
        borderRadius: '25px',
        fontSize: '16px',
        fontWeight: '700',
        transition: 'all 0.3s ease',
        width: '100%',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <span style={{
        position: 'relative',
        zIndex: 1
      }}>
        {getButtonContent()}
      </span>
      
      {loading && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '20px',
          height: '20px',
          border: '2px solid rgba(255,255,255,0.3)',
          borderTop: '2px solid white',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}></div>
      )}
      
      <style jsx>{`
        @keyframes spin {
          0% { transform: translate(-50%, -50%) rotate(0deg); }
          100% { transform: translate(-50%, -50%) rotate(360deg); }
        }
      `}</style>
    </button>
  );
};

export default EnrollmentForm;

