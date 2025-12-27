import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(rgba(59, 130, 246, 0.8), rgba(29, 78, 216, 0.8)), url("https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&h=800&fit=crop")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: 'white',
        padding: '4rem 2rem',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
            Master New Skills with Expert-Led Online Courses
          </h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
            Join thousands of learners advancing their careers through our comprehensive course management platform
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/courses" style={{
              background: 'white',
              color: '#1d4ed8',
              padding: '1rem 2rem',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: '600',
              transition: 'transform 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}>
              Explore 500+ Courses
            </Link>
            <Link to="/student" style={{
              background: 'rgba(255,255,255,0.2)',
              color: 'white',
              padding: '1rem 2rem',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: '600',
              border: '2px solid white',
              transition: 'transform 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}>
              Start Learning Today
            </Link>
          </div>
        </div>
      </section>

      {/* Course Categories */}
      <section style={{ 
        padding: '4rem 2rem', 
        background: 'linear-gradient(rgba(248, 250, 252, 0.9), rgba(248, 250, 252, 0.9)), url("https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200&h=600&fit=crop")',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.5rem', color: '#1e293b' }}>
            Popular Course Categories
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem'
          }}>
            <div style={{
              background: 'linear-gradient(135deg, #f0f9ff, #e0f2fe)',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-5px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}>
              <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop" 
                   alt="Programming courses" 
                   style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ marginBottom: '1rem', color: '#1e293b' }}>💻 Programming & Development</h3>
                <p style={{ color: '#64748b', lineHeight: '1.6', marginBottom: '1rem' }}>
                  Master coding languages like Python, JavaScript, Java, and more. Build real-world projects and advance your tech career.
                </p>
                <span style={{ color: '#3b82f6', fontWeight: '600' }}>120+ Courses Available</span>
              </div>
            </div>

            <div style={{
              background: 'linear-gradient(135deg, #fef3c7, #fde68a)',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-5px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}>
              <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop" 
                   alt="Business courses" 
                   style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ marginBottom: '1rem', color: '#1e293b' }}>📊 Business & Management</h3>
                <p style={{ color: '#64748b', lineHeight: '1.6', marginBottom: '1rem' }}>
                  Develop leadership skills, learn project management, marketing strategies, and entrepreneurship fundamentals.
                </p>
                <span style={{ color: '#f59e0b', fontWeight: '600' }}>85+ Courses Available</span>
              </div>
            </div>

            <div style={{
              background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-5px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}>
              <img src="https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=400&h=250&fit=crop" 
                   alt="Design courses" 
                   style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ marginBottom: '1rem', color: '#1e293b' }}>🎨 Design & Creative Arts</h3>
                <p style={{ color: '#64748b', lineHeight: '1.6', marginBottom: '1rem' }}>
                  Explore graphic design, UI/UX, digital art, photography, and creative thinking to bring your ideas to life.
                </p>
                <span style={{ color: '#10b981', fontWeight: '600' }}>95+ Courses Available</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Features */}
      <section style={{ 
        padding: '4rem 2rem', 
        background: 'linear-gradient(rgba(248, 250, 252, 0.95), rgba(248, 250, 252, 0.95)), url("https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&h=600&fit=crop")',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.5rem', color: '#1e293b' }}>
            Why Students Choose Our Platform
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            <div style={{
              background: 'white',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-5px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}>
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=250&fit=crop" 
                   alt="Interactive learning" 
                   style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ marginBottom: '1rem', color: '#1e293b' }}>🎯 Interactive Learning Experience</h3>
                <p style={{ color: '#64748b', lineHeight: '1.6' }}>
                  Engage with hands-on projects, quizzes, and assignments. Track your progress with detailed analytics and personalized feedback from instructors.
                </p>
              </div>
            </div>

            <div style={{
              background: 'white',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-5px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}>
              <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=250&fit=crop" 
                   alt="Expert instructors" 
                   style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ marginBottom: '1rem', color: '#1e293b' }}>👨‍🏫 Learn from Industry Experts</h3>
                <p style={{ color: '#64748b', lineHeight: '1.6' }}>
                  Our instructors are professionals with years of real-world experience. Get insights from practitioners who've built successful careers in their fields.
                </p>
              </div>
            </div>

            <div style={{
              background: 'white',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-5px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}>
              <img src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=250&fit=crop" 
                   alt="Flexible learning" 
                   style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ marginBottom: '1rem', color: '#1e293b' }}>⏰ Learn at Your Own Pace</h3>
                <p style={{ color: '#64748b', lineHeight: '1.6' }}>
                  Access courses 24/7 from any device. Download materials for offline study and set your own learning schedule that fits your lifestyle.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section style={{ 
        padding: '4rem 2rem', 
        background: 'linear-gradient(rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.9)), url("https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&h=600&fit=crop")',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.5rem', color: '#1e293b' }}>
            Student Success Stories
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '2rem'
          }}>
            <div style={{
              background: 'linear-gradient(135deg, #f8fafc, #e2e8f0)',
              borderRadius: '12px',
              padding: '2rem',
              boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face" 
                     alt="Student" 
                     style={{ width: '60px', height: '60px', borderRadius: '50%', marginRight: '1rem' }} />
                <div>
                  <h4 style={{ margin: 0, color: '#1e293b' }}>Alex Johnson</h4>
                  <p style={{ margin: 0, color: '#64748b', fontSize: '0.9rem' }}>Software Developer</p>
                </div>
              </div>
              <p style={{ color: '#64748b', lineHeight: '1.6', fontStyle: 'italic' }}>
                "The programming courses helped me transition from marketing to software development. The hands-on projects and mentor support were invaluable. I landed my dream job within 6 months!"
              </p>
            </div>

            <div style={{
              background: 'linear-gradient(135deg, #f8fafc, #e2e8f0)',
              borderRadius: '12px',
              padding: '2rem',
              boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                <img src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=60&h=60&fit=crop&crop=face" 
                     alt="Student" 
                     style={{ width: '60px', height: '60px', borderRadius: '50%', marginRight: '1rem' }} />
                <div>
                  <h4 style={{ margin: 0, color: '#1e293b' }}>Sarah Chen</h4>
                  <p style={{ margin: 0, color: '#64748b', fontSize: '0.9rem' }}>UX Designer</p>
                </div>
              </div>
              <p style={{ color: '#64748b', lineHeight: '1.6', fontStyle: 'italic' }}>
                "The design courses gave me the skills and confidence to freelance. The portfolio projects I built during the course directly led to my first client contracts. Amazing platform!"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{
        background: 'linear-gradient(rgba(30, 41, 59, 0.9), rgba(51, 65, 85, 0.9)), url("https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=1200&h=600&fit=crop")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: 'white',
        padding: '3rem 2rem'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.5rem' }}>
            Join Our Growing Community
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2rem',
            textAlign: 'center'
          }}>
            <div>
              <h3 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>500+</h3>
              <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>Expert-Led Courses</p>
            </div>
            <div>
              <h3 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>10K+</h3>
              <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>Active Students</p>
            </div>
            <div>
              <h3 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>200+</h3>
              <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>Industry Instructors</p>
            </div>
            <div>
              <h3 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>95%</h3>
              <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>Course Completion Rate</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;