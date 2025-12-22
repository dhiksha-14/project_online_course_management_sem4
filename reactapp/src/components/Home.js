// src/components/Home.js - Ultra Interactive
import React, { useState, useEffect, useCallback } from "react";

const Home = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [clicks, setClicks] = useState([]);
  const [hoveredCard, setHoveredCard] = useState(null);

  // Track mouse movement for sparkles
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Click sparkle effect
  const handleClick = useCallback((e) => {
    setClicks(prev => [...prev, { x: e.clientX, y: e.clientY }].slice(-15));
  }, []);

  // Animate clicks
  useEffect(() => {
    const interval = setInterval(() => {
      setClicks(c => c.map(click => ({ ...click, opacity: (click.opacity || 1) - 0.1 })).filter(c => (c.opacity || 1) > 0));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #ff9a9e 0%, #a8e6cf 50%, #b8e6ff 100%)',
        padding: '6rem 2rem 4rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'none'
      }}
      onClick={handleClick}
    >

      {/* Mouse-following sparkles */}
      <div 
        style={{
          position: 'fixed',
          left: mousePos.x - 25,
          top: mousePos.y - 25,
          width: '50px',
          height: '50px',
          background: `
            radial-gradient(circle 10px at 20% 20%, #ff6b9d 0%, transparent 50%),
            radial-gradient(circle 8px at 80% 80%, #3b82f6 0%, transparent 50%),
            radial-gradient(circle 6px at 40% 60%, #ff8fab 0%, transparent 50%)
          `,
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 1000,
          transition: 'all 0.1s ease-out',
          filter: `drop-shadow(0 0 10px rgba(255,107,157,0.8))`
        }}
      />

      {/* Click sparkles */}
      {clicks.map((click, i) => (
        <div
          key={i}
          style={{
            position: 'fixed',
            left: click.x - 5,
            top: click.y - 5,
            width: '10px',
            height: '10px',
            background: '#ff6b9d',
            borderRadius: '50%',
            pointerEvents: 'none',
            zIndex: 999,
            opacity: click.opacity || 1,
            transform: 'scale(1)',
            animation: 'explode 0.6s ease-out forwards'
          }}
        />
      ))}

      {/* Interactive Hero Text */}
      <h1>
        Welcome to the Course Management System ✨
      </h1>

     
      <p style={{
        fontSize: '1.4rem',
        color: 'rgba(26,32,44,0.9)',
        maxWidth: '500px',
        marginBottom: '4rem',
        padding: '2rem',
        background: 'rgba(255,255,255,0.6)',
        borderRadius: '24px',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.3)',
        boxShadow: `0 20px 40px rgba(0,0,0,0.1),
                    ${mousePos.x < window.innerWidth/2 ? '10px 0 20px rgba(255,107,157,0.2)' : 'inset 10px 0 20px rgba(59,130,246,0.2)'}`,
        cursor: 'pointer',
        transition: 'all 0.3s ease'
      }}
      onMouseEnter={(e) => {
        e.target.style.transform = 'scale(1.02)';
        e.target.style.boxShadow = '0 30px 60px rgba(0,0,0,0.2)';
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = 'scale(1)';
        e.target.style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)';
      }}
      onClick={() => alert('🎉 Interactive! Try clicking anywhere!')}
      >
        Click anywhere for magic sparkles! 🖱️✨ Create & manage courses effortlessly
      </p>


      {/* Super Interactive Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '2rem',
        maxWidth: '800px',
        perspective: '1000px'
      }}>
        {[
          { icon: '📚', title: 'Courses', desc: 'Unlimited', color: '#ff6b9d' },
          { icon: '🎯', title: 'Success', desc: '100%', color: '#3b82f6' },
          { icon: '⚡', title: 'Fast', desc: 'Lightning', color: '#10b981' }
        ].map((card, i) => (
          <div
            key={i}
            style={{
              background: 'rgba(255,255,255,0.4)',
              backdropFilter: 'blur(25px)',
              padding: '2.5rem 1.5rem',
              borderRadius: '28px',
              border: '1px solid rgba(255,255,255,0.4)',
              cursor: 'pointer',
              transform: hoveredCard === i 
                ? `rotateY(${mousePos.x < window.innerWidth/2 ? '-10deg' : '10deg'}) 
                   rotateX(5deg) scale(1.15) translateY(-20px)` 
                : 'rotateY(0deg) scale(1)',
              transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
              boxShadow: hoveredCard === i 
                ? `0 35px 70px ${card.color}50` 
                : '0 20px 40px rgba(0,0,0,0.15)'
            }}
            onMouseEnter={() => setHoveredCard(i)}
            onMouseLeave={() => setHoveredCard(null)}
            onClick={() => {
              setClicks(prev => [...prev, { x: 200 + i*250, y: 400 }].slice(-15));
              alert(`${card.title} clicked! 🎉`);
            }}
          >
            <div style={{ 
              fontSize: '3.5rem', 
              marginBottom: '1rem',
              filter: hoveredCard === i ? `drop-shadow(0 0 20px ${card.color}80)` : 'none'
            }}>
              {card.icon}
            </div>
            <h3 style={{ 
              fontSize: '1.4rem', 
              fontWeight: '800', 
              color: card.color,
              marginBottom: '0.5rem',
              transform: hoveredCard === i ? 'scale(1.1)' : 'scale(1)'
            }}>
              {card.title}
            </h3>
            <p style={{ 
              fontSize: '1.8rem', 
              fontWeight: '900', 
              color: 'white',
              textShadow: `0 4px 15px ${card.color}60`,
              margin: 0
            }}>
              {card.desc}
            </p>
          </div>
        ))}
      </div>



      <style jsx>{`
        @keyframes explode {
          0% { transform: scale(0); opacity: 1; }
          100% { transform: scale(3); opacity: 0; }
        }
        @keyframes glow {
          0%, 100% { filter: drop-shadow(0 0 20px rgba(255,107,157,0.6)); }
          50% { filter: drop-shadow(0 0 40px rgba(59,130,246,0.8)); }
        }
      `}</style>
    </div>
  );
};

export default Home;

