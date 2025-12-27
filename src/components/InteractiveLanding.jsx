import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const InteractiveLanding = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState([]);
  const [currentShape, setCurrentShape] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const [showImageUpload, setShowImageUpload] = useState(false);
  const [uploadedImages, setUploadedImages] = useState([]);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  const shapes = ['🎯', '📚', '🚀', '⭐', '💡', '🎓'];
  const defaultImages = [
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=300&fit=crop'
  ];

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImages(prev => [...prev, event.target.result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const allImages = [...defaultImages, ...uploadedImages];

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 4 + 2,
      speedX: (Math.random() - 0.5) * 2,
      speedY: (Math.random() - 0.5) * 2,
      opacity: Math.random() * 0.5 + 0.3
    }));
    setParticles(newParticles);

    const shapeInterval = setInterval(() => {
      setCurrentShape(prev => (prev + 1) % shapes.length);
    }, 2000);

    const imageInterval = setInterval(() => {
      if (allImages.length > 0) {
        setImageIndex(prev => (prev + 1) % allImages.length);
      }
    }, 3000);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(shapeInterval);
      clearInterval(imageInterval);
    };
  }, [allImages.length]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(particle => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;

        if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(100, 116, 139, ${particle.opacity})`;
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    animate();
  }, [particles]);

  return (
    <div style={{
      position: 'relative',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          zIndex: 1
        }}
      />

      <div style={{
        position: 'fixed',
        left: mousePos.x - 25,
        top: mousePos.y - 25,
        width: '50px',
        height: '50px',
        background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3), transparent)',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 2,
        transition: 'all 0.1s ease'
      }} />

      {/* Floating Images */}
      {allImages.length > 0 && (
        <>
          <div style={{
            position: 'absolute',
            top: '10%',
            right: '10%',
            width: '200px',
            height: '150px',
            borderRadius: '15px',
            overflow: 'hidden',
            boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
            zIndex: 2,
            animation: 'float1 4s ease-in-out infinite'
          }}>
            <img src={allImages[imageIndex]} alt="Dynamic" style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'all 0.5s ease'
            }} />
          </div>
          
          <div style={{
            position: 'absolute',
            bottom: '15%',
            left: '8%',
            width: '180px',
            height: '120px',
            borderRadius: '15px',
            overflow: 'hidden',
            boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
            zIndex: 2,
            animation: 'float2 5s ease-in-out infinite'
          }}>
            <img src={allImages[(imageIndex + 1) % allImages.length]} alt="Dynamic" style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'all 0.5s ease'
            }} />
          </div>

          <div style={{
            position: 'absolute',
            top: '60%',
            right: '5%',
            width: '160px',
            height: '100px',
            borderRadius: '15px',
            overflow: 'hidden',
            boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
            zIndex: 2,
            animation: 'float3 6s ease-in-out infinite'
          }}>
            <img src={allImages[(imageIndex + 2) % allImages.length]} alt="Dynamic" style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'all 0.5s ease'
            }} />
          </div>
        </>
      )}

      {/* Image Upload Button */}
      <button
        onClick={() => setShowImageUpload(!showImageUpload)}
        style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          background: 'rgba(59, 130, 246, 0.8)',
          color: 'white',
          border: 'none',
          borderRadius: '50px',
          padding: '15px 20px',
          fontSize: '1.2rem',
          cursor: 'pointer',
          zIndex: 10,
          transition: 'all 0.3s ease',
          backdropFilter: 'blur(10px)'
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'scale(1.1)';
          e.target.style.background = 'rgba(59, 130, 246, 1)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'scale(1)';
          e.target.style.background = 'rgba(59, 130, 246, 0.8)';
        }}
      >
        📸 Add Images
      </button>

      {/* Image Upload Panel */}
      {showImageUpload && (
        <div style={{
          position: 'fixed',
          top: '80px',
          right: '20px',
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(15px)',
          borderRadius: '15px',
          padding: '20px',
          zIndex: 10,
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            onChange={handleImageUpload}
            style={{ display: 'none' }}
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            style={{
              background: 'linear-gradient(45deg, #8b5cf6, #7c3aed)',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              padding: '10px 20px',
              cursor: 'pointer',
              fontSize: '1rem',
              transition: 'all 0.3s ease'
            }}
          >
            Choose Images
          </button>
        </div>
      )}

      <div style={{
        position: 'relative',
        zIndex: 3,
        textAlign: 'center',
        color: 'white',
        maxWidth: '800px',
        padding: '0 20px'
      }}>
        <div style={{
          fontSize: '8rem',
          marginBottom: '30px',
          animation: 'morph 2s ease-in-out infinite',
          filter: 'drop-shadow(0 0 20px rgba(59, 130, 246, 0.5))'
        }}>
          {shapes[currentShape]}
        </div>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 8vw, 5rem)',
          fontWeight: '900',
          marginBottom: '20px',
          background: 'linear-gradient(45deg, #3b82f6, #8b5cf6, #06b6d4)',
          backgroundSize: '200% 200%',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          animation: 'gradient 3s ease infinite'
        }}>
          OCMS Platform
        </h1>

        <p style={{
          fontSize: '1.5rem',
          marginBottom: '40px',
          opacity: 0.9,
          animation: 'fadeInUp 1s ease 0.5s both'
        }}>
          Experience the future of online learning
        </p>

        <div style={{
          display: 'flex',
          gap: '20px',
          justifyContent: 'center',
          flexWrap: 'wrap',
          animation: 'fadeInUp 1s ease 1s both'
        }}>
          <Link
            to="/courses"
            style={{
              padding: '15px 30px',
              background: 'linear-gradient(45deg, #3b82f6, #1d4ed8)',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '50px',
              fontSize: '1.1rem',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              boxShadow: '0 10px 30px rgba(59, 130, 246, 0.3)'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-5px) scale(1.05)';
              e.target.style.boxShadow = '0 20px 40px rgba(59, 130, 246, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0) scale(1)';
              e.target.style.boxShadow = '0 10px 30px rgba(59, 130, 246, 0.3)';
            }}
          >
            🎯 Explore Courses
          </Link>

          <Link
            to="/instructor"
            style={{
              padding: '15px 30px',
              background: 'linear-gradient(45deg, #8b5cf6, #7c3aed)',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '50px',
              fontSize: '1.1rem',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              boxShadow: '0 10px 30px rgba(139, 92, 246, 0.3)'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-5px) scale(1.05)';
              e.target.style.boxShadow = '0 20px 40px rgba(139, 92, 246, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0) scale(1)';
              e.target.style.boxShadow = '0 10px 30px rgba(139, 92, 246, 0.3)';
            }}
          >
            👨🏫 Start Teaching
          </Link>

          <Link
            to="/student"
            style={{
              padding: '15px 30px',
              background: 'linear-gradient(45deg, #06b6d4, #0891b2)',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '50px',
              fontSize: '1.1rem',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              boxShadow: '0 10px 30px rgba(6, 182, 212, 0.3)'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-5px) scale(1.05)';
              e.target.style.boxShadow = '0 20px 40px rgba(6, 182, 212, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0) scale(1)';
              e.target.style.boxShadow = '0 10px 30px rgba(6, 182, 212, 0.3)';
            }}
          >
            📚 Student Portal
          </Link>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '30px',
          marginTop: '80px',
          animation: 'fadeInUp 1s ease 1.5s both'
        }}>
          {[
            { number: '500+', label: 'Courses', icon: '📖' },
            { number: '10K+', label: 'Students', icon: '👥' },
            { number: '200+', label: 'Instructors', icon: '🎓' }
          ].map((stat, index) => (
            <div
              key={index}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                padding: '30px 20px',
                borderRadius: '20px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-10px)';
                e.target.style.background = 'rgba(255, 255, 255, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.background = 'rgba(255, 255, 255, 0.1)';
              }}
            >
              <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{stat.icon}</div>
              <div style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '5px' }}>
                {stat.number}
              </div>
              <div style={{ fontSize: '1rem', opacity: 0.8 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes morph {
          0%, 100% { transform: scale(1) rotate(0deg); }
          50% { transform: scale(1.1) rotate(180deg); }
        }
        
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float1 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }

        @keyframes float2 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(-3deg); }
        }

        @keyframes float3 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-25px) rotate(2deg); }
        }
      `}</style>
    </div>
  );
};

export default InteractiveLanding;