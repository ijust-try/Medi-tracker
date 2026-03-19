import React, { useState } from 'react';
import pillImage from './pill.jpg'; 

function SignInPage() {
  const [userType, setUserType] = useState('User');

  const handleSignIn = (e) => {
    e.preventDefault();
    alert(`Signed in successfully!`);
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    alert(`Account created successfully as ${userType}!`);
  };

  return (
    <div style={{ ...pageStyle, backgroundImage: `url(${pillImage})` }}>
      <div style={overlayStyle}>
        <div style={containerStyle}>
          <h1 style={headerStyle}>Welcome to Medi Buddy</h1>

          {/* Sign In Form */}
          <form onSubmit={handleSignIn} style={formStyle}>
            <div style={formGroupStyle}>
              <label style={labelStyle}>Email</label>
              <input type="email" required style={inputStyle} />
            </div>
            <div style={formGroupStyle}>
              <label style={labelStyle}>Password</label>
              <input type="password" required style={inputStyle} />
            </div>
            <button type="submit" style={buttonStyle}>Sign In</button>
          </form>

          {/* Sign Up Prompt */}
          <p style={signupPromptStyle}>
            Haven't Signed Up yet? <a href="#signup-container" style={linkStyle}>Sign Up</a>
          </p>

          {/* Sign Up Form */}
          <div id="signup-container" style={signupContainerStyle}>
            <h2>Create New Account</h2>
            <form onSubmit={handleSignUp} style={formStyle}>
              <div style={formGroupStyle}>
                <label style={labelStyle}>Full Name</label>
                <input type="text" required style={inputStyle} />
              </div>
              <div style={formGroupStyle}>
                <label style={labelStyle}>Email</label>
                <input type="email" required style={inputStyle} />
              </div>
              <div style={formGroupStyle}>
                <label style={labelStyle}>Password</label>
                <input type="password" required style={inputStyle} />
              </div>
              <div style={formGroupStyle}>
                <label style={labelStyle}>Birth Date</label>
                <input type="date" required style={inputStyle} />
              </div>
              <div style={formGroupStyle}>
                <label style={labelStyle}>User Type</label>
                <select value={userType} onChange={(e) => setUserType(e.target.value)} style={inputStyle}>
                  <option value="User">User</option>
                  <option value="Caregiver">Caregiver</option>
                </select>
              </div>
              <button type="submit" style={buttonStyle}>Create Account</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

const pageStyle = {
  margin: 0,
  padding: 0,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  fontFamily: 'Arial, sans-serif',
  minHeight: '100vh',
  width: '100vw',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
};

const overlayStyle = {
  width: '100%',
  minHeight: '100vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  background: 'rgba(0, 0, 0, 0.4)', 
};

const containerStyle = {
  background: 'rgba(255, 255, 255, 0.95)',
  padding: '40px',
  borderRadius: '15px',
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
  width: '50%', 
  maxWidth: '600px', 
  textAlign: 'center',
  marginTop: '80px', 
};

const headerStyle = {
  color: '#2E5A88',
  textAlign: 'center',
  marginBottom: '30px',
};

const formGroupStyle = {
  marginBottom: '20px',
  textAlign: 'left',
};

const labelStyle = {
  display: 'block',
  color: '#2E5A88',
  marginBottom: '8px',
  fontSize: '16px',
};

const inputStyle = {
  width: '100%',
  padding: '12px',
  border: '1px solid #7EB2E6',
  borderRadius: '8px',
  fontSize: '16px',
};

const buttonStyle = {
  background: '#7EB2E6',
  color: 'white',
  padding: '12px 30px',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  width: '100%',
  fontSize: '16px',
};

const signupPromptStyle = {
  textAlign: 'center',
  marginTop: '20px',
};

const linkStyle = {
  color: '#5C8DB7',
};

const formStyle = {
  marginBottom: '20px',
};

const signupContainerStyle = {
  marginTop: '50px',
};

export default SignInPage;
