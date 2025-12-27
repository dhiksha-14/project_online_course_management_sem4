import { Link } from "react-router-dom";
import "../styles/navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar" style={{
      background: 'linear-gradient(135deg, #1e293b, #334155)',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      transition: 'all 0.3s ease'
    }}>
      <div className="nav-center">
        <Link to="/" className="nav-btn" style={{
          transition: 'all 0.3s ease',
          borderRadius: '8px',
          position: 'relative',
          overflow: 'hidden',
          color: '#f1f5f9',
          fontWeight: '600'
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-2px) scale(1.05)';
          e.target.style.boxShadow = '0 4px 15px rgba(59, 130, 246, 0.3)';
          e.target.style.background = 'linear-gradient(45deg, #3b82f6, #1d4ed8)';
          e.target.style.color = '#ffffff';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0) scale(1)';
          e.target.style.boxShadow = 'none';
          e.target.style.background = 'transparent';
          e.target.style.color = '#f1f5f9';
        }}>
          🏠 Home
        </Link>
        <Link to="/courses" className="nav-btn" style={{
          transition: 'all 0.3s ease',
          borderRadius: '8px',
          position: 'relative',
          overflow: 'hidden',
          color: '#f1f5f9',
          fontWeight: '600'
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-2px) scale(1.05)';
          e.target.style.boxShadow = '0 4px 15px rgba(236, 72, 153, 0.4)';
          e.target.style.background = 'linear-gradient(45deg, #ec4899, #be185d)';
          e.target.style.color = '#ffffff';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0) scale(1)';
          e.target.style.boxShadow = 'none';
          e.target.style.background = 'transparent';
          e.target.style.color = '#f1f5f9';
        }}>
          📚 Courses
        </Link>
        <Link to="/student" className="nav-btn" style={{
          transition: 'all 0.3s ease',
          borderRadius: '8px',
          position: 'relative',
          overflow: 'hidden',
          color: '#f1f5f9',
          fontWeight: '600'
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-2px) scale(1.05)';
          e.target.style.boxShadow = '0 4px 15px rgba(245, 158, 11, 0.4)';
          e.target.style.background = 'linear-gradient(45deg, #f59e0b, #d97706)';
          e.target.style.color = '#ffffff';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0) scale(1)';
          e.target.style.boxShadow = 'none';
          e.target.style.background = 'transparent';
          e.target.style.color = '#f1f5f9';
        }}>
          🎓 Student Dashboard
        </Link>
        <Link to="/instructor" className="nav-btn" style={{
          transition: 'all 0.3s ease',
          borderRadius: '8px',
          position: 'relative',
          overflow: 'hidden',
          color: '#f1f5f9',
          fontWeight: '600'
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-2px) scale(1.05)';
          e.target.style.boxShadow = '0 4px 15px rgba(168, 85, 247, 0.4)';
          e.target.style.background = 'linear-gradient(45deg, #a855f7, #7c3aed)';
          e.target.style.color = '#ffffff';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0) scale(1)';
          e.target.style.boxShadow = 'none';
          e.target.style.background = 'transparent';
          e.target.style.color = '#f1f5f9';
        }}>
          👨🏫 Instructor Dashboard
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;