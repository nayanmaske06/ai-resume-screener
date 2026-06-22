import { useState } from 'react'

function App() {
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  // Ye ek Mock Function hai jo asli API call ki acting karta hai
  const handleAnalyze = () => {
    if (!resumeText || !jobDescription) {
      alert("Please paste both Resume and Job Description!");
      return;
    }

    setLoading(true);
    setResult('');

    // Hum jaan-boojh kar 3 second ka wait time dalenge taaki lage ki AI soch raha hai
    setTimeout(() => {
      // Ek random mock result generate karna (Jaise professional app karta hai)
      const matchScore = Math.floor(Math.random() * (85 - 60 + 1) + 60); // 60 se 85 ke beech random score
      const mockResult = `
        **ATS Match Percentage:** ${matchScore}%
        
        **Top Missing Keywords:** React.js, State Management, API Integration
        
        **Suggestions for Improvement:**
        1. Add more specific technical keywords related to frontend development.
        2. Highlight any projects where you built web applications from scratch.
      `;
      
      setResult(mockResult);
      setLoading(false);
    }, 3000); // 3000ms = 3 seconds
  }

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto', color: '#fff' }}>
      
      <h1 style={{ textAlign: 'center' }}>🚀 AI Resume Screener</h1>
      <p style={{ textAlign: 'center', color: '#ccc' }}>
        Check how well your resume matches the job description!
      </p>

      <div style={{ display: 'flex', gap: '20px', marginTop: '30px' }}>
        <div style={{ flex: 1 }}>
          <h3>📄 Your Resume</h3>
          <textarea
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            placeholder="Paste your resume text here..."
            style={{ width: '100%', height: '300px', padding: '10px', fontSize: '14px', backgroundColor: '#222', color: '#fff', border: '1px solid #444' }}
          />
        </div>
        <div style={{ flex: 1 }}>
          <h3>💼 Job Description</h3>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description here..."
            style={{ width: '100%', height: '300px', padding: '10px', fontSize: '14px', backgroundColor: '#222', color: '#fff', border: '1px solid #444' }}
          />
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        <button 
          onClick={handleAnalyze}
          disabled={loading}
          style={{ 
          padding: '12px 24px', 
          fontSize: '16px', 
          backgroundColor: loading ? '#555' : '#007BFF', 
          color: 'white', 
          border: 'none', 
          borderRadius: '5px',
          cursor: loading ? 'not-allowed' : 'pointer'
        }}>
          {loading ? 'Analyzing Match... ⏳' : 'Analyze Match Percentage'}
        </button>
      </div>

      {result && (
        <div style={{ marginTop: '40px', padding: '20px', backgroundColor: '#1e1e1e', border: '1px solid #007BFF', borderRadius: '8px' }}>
          <h2 style={{ color: '#007BFF', marginTop: 0 }}>📊 Analysis Result</h2>
          <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
            {result}
          </div>
        </div>
      )}
    </div>
  )
}

export default App
