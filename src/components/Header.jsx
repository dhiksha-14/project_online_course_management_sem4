const Header = () => (
  <header
    className="header"
    style={{
      height: "80px",
      background: "linear-gradient(135deg, #1e293b 0%, #334155 50%, #475569 100%)",
      position: "relative",
      overflow: "hidden",
      boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transition: "all 0.3s ease",
      cursor: "pointer"
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-2px)';
      e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.2)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    }}
  >
    {/* Background overlay */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          'url("https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200&h=300&fit=crop&crop=center")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        opacity: 0.08,
        zIndex: 1,
        transition: "opacity 0.3s ease"
      }}
    />

    {/* Title */}
    <h1
      style={{
        background: "linear-gradient(45deg, #f1f5f9, #e2e8f0, #cbd5e1)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundSize: "200% 200%",
        animation: "gradient 3s ease infinite, pulse 2s ease-in-out infinite",
        fontSize: "1.5rem",
        fontWeight: "700",
        letterSpacing: "0.5px",
        position: "relative",
        zIndex: 2,
        margin: 0,
        transition: "transform 0.3s ease"
      }}
      onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
      onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
    >
      🎓 Online Course Management System
    </h1>

    <style>{`
      @keyframes gradient {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      @keyframes pulse {
        0%, 100% { filter: brightness(1); }
        50% { filter: brightness(1.1); }
      }
    `}</style>
  </header>
);

export default Header;
