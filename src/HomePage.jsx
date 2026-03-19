import React from 'react';
import cookie from './cookie.jpg'; 

function HomePage() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Hi! I am Sudeshna V</h1>
      <h2 style={styles.subtitle}>
        <i>Spreading positivity</i>
      </h2>

      <hr style={styles.hr} />

      <h3>More about me:</h3>
      <div style={styles.aboutSection}>
        <img
          src={cookie} 
          style={styles.profileImage}
          alt="This is a picture of Cookie and me."
          title="Cookie and me"
        />
        <p style={styles.aboutText}>
          I am a student of <b>VIT Vellore</b>, pursuing a degree in <em>Computer Science</em> with a specialization in <em>Bioinformatics</em>.  
          I am based in <b>Chennai</b> and completed my schooling there.
        </p>
      </div>

      <hr style={styles.hr} />

      <h3>Objective:</h3>
      <p style={styles.infoText}>
        Prescription Alert Medicine Tracker <b>Medi Buddy</b> is a web-based prescription tracking system designed to help users manage their medication schedules effectively.  
        It provides timely alerts, ensuring patients take the right medicine at the right time.
      </p>

      <h3>Inspiration for my project:</h3>
      <p style={styles.infoText}>
        Growing up with my grandparents (aged 83 and 74), I have witnessed the challenges they face in managing multiple medications daily.  
        With various prescriptions, different dosages, and specific timing requirements—some before meals, others after—it can get overwhelming to keep track of at that age.  
        As a young person, I myself find it difficult to remember their schedules accurately, and I realized that many other families might face the same struggle.
      </p>

      <p style={styles.infoText}>
        This inspired me to develop Medi Buddy which is particularly beneficial for <b>elderly individuals</b> and those with <b>dementia</b>, minimizing the risk of missing their routine doses.
      </p>

      <h3>Salient Features of my website:</h3>
      <ul style={styles.featureList}>
        <li>A structured medication schedule</li>
        <li>
          Users can log their prescribed medicines, set dosage times, and specify whether the medication should be taken before or after food.
        </li>
        <li>Bold colors and big fonts enabling easy access for elderly users</li>
        <li>Real-time reminders</li>
        <li>Caregiver notifications to enhance medication adherence</li>
      </ul>
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: '#cfe8fc', 
    minHeight: '100vh',
    width: '100vw', 
    padding: '40px',
    fontFamily: 'Arial, sans-serif',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: '2.5rem',
    color: '#2c3e50',
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: '1.5rem',
    color: '#34495e',
    marginBottom: '20px',
  },
  aboutSection: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'left',
    maxWidth: '900px',
    margin: '0 auto',
    gap: '20px',
    flexWrap: 'wrap',
  },
  profileImage: {
    width: '280px', 
    height: '200px',
    objectFit: 'cover',
    borderRadius: '15px',
    border: '3px solid #7EB2E6',
  },
  aboutText: {
    fontSize: '1.2rem',
    color: '#2c3e50',
    maxWidth: '600px',
  },
  infoText: {
    fontSize: '1.2rem',
    color: '#34495e',
    maxWidth: '900px',
    margin: '10px auto',
    textAlign: 'justify',
    lineHeight: '1.6',
  },
  featureList: {
    textAlign: 'left',
    maxWidth: '900px',
    margin: '20px auto',
    fontSize: '1.2rem',
    color: '#2c3e50',
  },
  hr: {
    width: '80%',
    border: '1px solid #7EB2E6',
    margin: '20px auto',
  },
};

export default HomePage;