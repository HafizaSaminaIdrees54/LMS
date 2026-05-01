import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BookOpen, User, GraduationCap, ArrowRight, CheckCircle, X } from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  const [courses, setCourses] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [studentData, setStudentData] = useState({ name: '', email: '' });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/courses`);
      setCourses(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching courses:", err);
      setLoading(false);
    }
  };

  const handleEnroll = (course) => {
    setSelectedCourse(course);
    setShowModal(true);
  };

  const submitEnrollment = async (e) => {
    e.preventDefault();
    try {
      // 1. Check if student exists or create new one
      let studentId;
      try {
        const studentRes = await axios.get(`${API_BASE_URL}/students/${studentData.email}`);
        studentId = studentRes.data._id;
      } catch (err) {
        const newStudentRes = await axios.post(`${API_BASE_URL}/students`, studentData);
        studentId = newStudentRes.data._id;
      }

      // 2. Enroll in course
      const enrollRes = await axios.post(`${API_BASE_URL}/students/enroll`, {
        studentId,
        courseId: selectedCourse._id
      });

      setMessage('Successfully enrolled in ' + selectedCourse.title);
      setTimeout(() => {
        setMessage('');
        setShowModal(false);
        fetchCourses(); // Refresh to see updated count if needed
      }, 3000);
    } catch (err) {
      console.error("Enrollment failed:", err);
      setMessage(err.response?.data?.message || 'Enrollment failed');
    }
  };

  return (
    <div className="app">
      <nav>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <div className="logo">EduFlow</div>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <a href="#" style={{ color: 'white', textDecoration: 'none' }}>Courses</a>
            <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Instructors</a>
            <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>My Learning</a>
          </div>
        </div>
      </nav>

      <section className="hero">
        <div className="container">
          <h1>Master Your Future</h1>
          <p>Explore thousands of high-quality courses taught by industry experts. Join over 10 million students today.</p>
          <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 auto' }}>
            Get Started <ArrowRight size={18} />
          </button>
        </div>
      </section>

      <main className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2>Popular Courses</h2>
          <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted)' }}>
            <span style={{ color: 'var(--primary)', fontWeight: 600 }}>All</span>
            <span>Design</span>
            <span>Development</span>
            <span>Business</span>
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem' }}>Loading courses...</div>
        ) : (
          <div className="course-grid">
            {courses.map(course => (
              <div key={course._id} className="course-card">
                <img src={course.thumbnail || 'https://via.placeholder.com/400x200'} alt={course.title} />
                <div className="course-content">
                  <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.75rem', background: 'rgba(99, 102, 241, 0.2)', color: 'var(--primary)', padding: '0.2rem 0.6rem', borderRadius: '1rem' }}>
                      Best Seller
                    </span>
                  </div>
                  <h3>{course.title}</h3>
                  <p>{course.description}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    <User size={16} /> {course.instructor} • <BookOpen size={16} /> {course.duration}
                  </div>
                  <div className="course-footer">
                    <span className="price">${course.price}</span>
                    <button className="btn btn-primary" onClick={() => handleEnroll(course)}>Enroll Now</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem' }}>Course Enrollment</h2>
              <X style={{ cursor: 'pointer', color: 'var(--text-muted)' }} onClick={() => setShowModal(false)} />
            </div>
            
            {message ? (
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <CheckCircle size={48} color="#22c55e" style={{ marginBottom: '1rem' }} />
                <p style={{ fontWeight: 600 }}>{message}</p>
              </div>
            ) : (
              <form onSubmit={submitEnrollment}>
                <div style={{ marginBottom: '1rem', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '0.5rem' }}>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Enrolling in:</p>
                  <p style={{ fontWeight: 600 }}>{selectedCourse?.title}</p>
                </div>
                <div className="form-group">
                  <label>Full Name</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="Enter your name" 
                    value={studentData.name}
                    onChange={(e) => setStudentData({...studentData, name: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input 
                    type="email" 
                    required 
                    placeholder="name@example.com" 
                    value={studentData.email}
                    onChange={(e) => setStudentData({...studentData, email: e.target.value})}
                  />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                  Confirm Enrollment
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      <footer style={{ borderTop: '1px solid var(--glass-border)', padding: '4rem 0', marginTop: '4rem' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          <div>© 2026 EduFlow Learning. All rights reserved.</div>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Contact Us</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
