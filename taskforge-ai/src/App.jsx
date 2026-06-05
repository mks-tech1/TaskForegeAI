import { GoogleGenAI, Type } from '@google/genai'
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

// Initialize the Gemini client 
// Replace the string with your actual key from Google AI Studio
const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

function App() {
  const [note, setNote] = useState("")
  const [task, setTask] = useState(null)
  const [loading, setLoading] = useState(false)

  const parseTaskWithAI = async () => {
    if (!note.trim()) return;
    setLoading(true);
    
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Analyze the following unstructured note and convert it into a highly structured task object: "${note}"`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              task_name: { type: Type.STRING },
              category: { type: Type.STRING },
              priority: { type: Type.STRING },
              estimated_minutes: { type: Type.INTEGER },
              due_date_relative: { type: Type.STRING },
            },
            required: ["task_name", "category", "priority"],
          },
        },
      });

      const resultData = JSON.parse(response.text);
      setTask(resultData);
    } catch (error) {
      console.error("AI parsing failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        
        <div>
          <h1>TaskForge AI</h1>
          <p>Drop your chaotic thoughts below to forge them into clean, structured tasks instantly.</p>
        </div>

        {/* Input Textarea using your layout alignment */}
        <div style={{ width: '100%', maxWidth: '500px', margin: '20px 0' }}>
          <textarea 
            value={note} 
            onChange={(e) => setNote(e.target.value)} 
            placeholder="e.g., Remind me to update the project dependencies tomorrow morning and email Sarah"
            rows={3}
            style={{ 
              width: '100%', 
              padding: '12px', 
              borderRadius: '8px', 
              border: '1px solid #444', 
              backgroundColor: '#1a1a1a', 
              color: '#fff',
              fontSize: '14px',
              resize: 'none'
            }}
          />
        </div>

        <button
          type="button"
          className="counter"
          onClick={parseTaskWithAI}
          disabled={loading}
          style={{ cursor: loading ? 'not-allowed' : 'pointer' }}
        >
          {loading ? "Forging Task..." : "⚡ Forge with AI"}
        </button>

        {/* Beautiful Dynamic Result Container */}
        {task && (
          <div style={{ 
            marginTop: '30px', 
            border: '1px solid #333', 
            padding: '20px', 
            borderRadius: '12px', 
            backgroundColor: '#111',
            textAlign: 'left',
            width: '100%',
            maxWidth: '500px'
          }}>
            <h3 style={{ marginTop: 0, color: '#646cff' }}>✨ Forged Workspace Item</h3>
            <p style={{ margin: '8px 0' }}><strong>Action Item:</strong> {task.task_name}</p>
            <p style={{ margin: '8px 0' }}><strong>Category:</strong> 🏷️ {task.category}</p>
            <p style={{ margin: '8px 0' }}><strong>Priority:</strong> 🚨 {task.priority}</p>
            <p style={{ margin: '8px 0' }}><strong>Timeline:</strong> 📅 {task.due_date_relative || "Flexible"}</p>
            <p style={{ margin: '8px 0' }}><strong>Est. Duration:</strong> ⏱️ {task.estimated_minutes ? `${task.estimated_minutes} mins` : "N/A"}</p>
          </div>
        )}
      </section>

      <div className="ticks"></div>

      {/* Keeping your lower navigation block intact for extra hackathon presentation value */}
      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Project Core</h2>
          <p>Built for Elevate 2026 Hackathon</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Frontend
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Powered by React
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Workspace Connections</h2>
          <p>Links and Project Resources</p>
          <ul>
            <li>
              <a href="https://github.com" target="_blank">
                <svg className="button-icon" role="presentation" aria-hidden="true">
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                Our Repository
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
