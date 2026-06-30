import React from 'react';
import './App.css';
import profileImg from './assets/profile.webp';

const attendedCourses = [
  { title: "PPTT-(8/22)", provider: "ပြည်ပညာရေးဒီဂရီကောလိပ်", year: "2022" },
];

const educationBackground = [
  { degree: "B.A (History)", university: "ပြည်တက္ကသိုလ်", year: "2022" }
];

const teachingClasses = [
  { grade: "Grade 5", subject: "All Subjects", room: "Room - A" },
];

function App() {
  return (
    <div className="portfolio-app">
      <div className="portfolio-container">
        
        {/* ပင်မ Profile Card */}
        <div className="profile-card">
          <div className="bg-aura" />
          
          {/* Avatar အဝိုင်းနှင့် Glow Effect */}
          <div className="avatar-container">
            <div className="avatar-glow" />
            <div className="avatar-spin-border" />
            <div className="avatar-inner">
              <img 
                src={profileImg} 
                alt="Teacher Profile" 
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1544717305-2782549b5136?w=400";
                }}
              />
            </div>
          </div>

          <h1 className="teacher-name">ဦးရဲသီဟ</h1>
          <span className="teacher-badge">လက်ထောက်မူလတန်းပြ</span>
          
          <hr className="divider" />

          {/* ၁။ ရရှိထားသော ဘွဲ့များ */}
          <div className="section-block">
            <h2 className="section-title">
              <span>ရရှိထားသော ဘွဲ့များ</span>
              <span className="line"></span>
            </h2>
            <div className="education-grid">
              {educationBackground.map((edu, index) => (
                <div key={index} className="edu-item-new">
                  <h3>{edu.degree}</h3>
                  <div className="edu-meta">
                    <span>{edu.university}</span>
                    <span className="year">{edu.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ၂။ တက်ရောက်ခဲ့သော သင်တန်းများ */}
          <div className="section-block">
            <h2 className="section-title">
              <span>တက်ရောက်ခဲ့သော သင်တန်းများ</span>
              <span className="line"></span>
            </h2>
            <div className="courses-grid">
              {attendedCourses.map((course, index) => (
                <div key={index} className="course-item">
                  <h3>{course.title}</h3>
                  <div className="course-meta">
                    <span>{course.provider}</span>
                    <span className="year">{course.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ၃။ သင်ကြားလျက်ရှိသော အတန်းများ */}
          <div className="section-block">
            <h2 className="section-title">
              <span>  သင်ကြားလျက်ရှိသော အတန်းများ</span>
              <span className="line"></span>
            </h2>
            <div className="classes-list">
              {teachingClasses.map((item, index) => (
                <div key={index} className="class-item">
                  <div className="class-info">
                    <span className="dot" />
                    <div>
                      <h3>{item.grade}</h3>
                      <p>{item.subject}</p>
                    </div>
                  </div>
                  <span className="room-tag">{item.room}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* 🤍 ဝါထွက်မသွားဘဲ တစ်သားတည်းကျလှပမည့် White Glass Footer */}
        <footer className="main-footer">
          <div className="footer-contact">
            <h4>ဆက်သွယ်ရန် လိပ်စာ</h4>
            <ul>
              <li className="contact-item-badge">
                <span className="contact-icon">🏢</span>
                <span>ဇီးကုန်းမြို့</span>
              </li>
              <li className="contact-item-badge">
                <span className="contact-icon">📞</span>
                <span>09-453363364</span>
              </li>
              <li className="contact-item-badge">
                <span className="contact-icon">✉️</span>
                <span>developer@gmail.com</span>
              </li>
            </ul>
          </div>
          <p className="copyright">&copy; {new Date().getFullYear()} Teacher Portfolio. All rights reserved.</p>
        </footer>


      </div>
    </div>
  );
}

export default App;
