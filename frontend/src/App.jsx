import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Doughnut, Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
} from 'chart.js';
import { motion } from 'framer-motion';
import { BookOpen, Mic, Activity, Layers, CheckCircle, AlertCircle, Info } from 'lucide-react';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler
);

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch from backend
    axios.get('http://localhost:5000/api/report')
      .then(res => {
        setData(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching data:", err);
        setError("Failed to load report data. Please ensure the backend is running on port 5000.");
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <div className="flex-center" style={{height: '100vh'}}>
      <div className="loader"></div>
    </div>
  );

  if (error) return (
    <div className="flex-center" style={{height: '100vh'}}>
        <p className="error-text">{error}</p>
    </div>
  );

  // Radar Data
  const radarData = {
    labels: ['Pronunciation', 'Fluency', 'Vocabulary', 'Grammar'],
    datasets: [
      {
        label: 'Candidate Score',
        data: [
          data.skills.pronunciation,
          data.skills.fluency,
          data.skills.vocabulary,
          data.skills.grammar
        ],
        backgroundColor: 'rgba(99, 102, 241, 0.2)', // Indigo
        borderColor: '#6366f1',
        borderWidth: 2,
        pointBackgroundColor: '#ec4899', // Pink
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#ec4899',
      },
    ],
  };

  const radarOptions = {
    scales: {
      r: {
        angleLines: { color: 'rgba(0,0,0,0.05)' },
        grid: { color: 'rgba(0,0,0,0.05)' },
        suggestedMin: 0,
        suggestedMax: 9,
        ticks: { display: false, stepSize: 2 },
        pointLabels: {
            font: { family: 'Outfit', size: 12 },
            color: '#6b7280'
        }
      }
    },
    plugins: {
        legend: { display: false }
    }
  };

  // Doughnut Data (Overall)
  const doughnutData = {
      labels: ['Score', 'Remaining'],
      datasets: [
          {
              data: [data.overallScore, 9 - data.overallScore],
              backgroundColor: ['#6366f1', '#e5e7eb'],
              borderWidth: 0,
              cutout: '85%',
              borderRadius: 20,
          }
      ]
  };
  
  // Feedback Logic
  const getFeedback = (score) => {
      if (score >= 8) return { text: "Excellent performance with strong control.", color: "text-green-600", icon: <CheckCircle size={20} color="#166534" /> };
      if (score >= 6) return { text: "Good performance with minor inaccuracies.", color: "text-yellow-600", icon: <Info size={20} color="#b45309" /> };
      return { text: "Needs improvement. Practice more.", color: "text-red-600", icon: <AlertCircle size={20} color="#991b1b" /> };
  };

  const feedback = getFeedback(data.overallScore);

  return (
    <div className="dashboard-container">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="glass-card"
      >
        <header className="header">
            <div>
                <h1 className="title">Speaking Assessment</h1>
                <p className="subtitle">
                   Student ID: <span className="mono">{data.studentId}</span> • Date: {new Date(data.submissionDate).toLocaleDateString()}
                </p>
            </div>
            <div className="badge">IELTS Mode</div>
        </header>

        <div className="dashboard-grid">
            {/* Left Column */}
            <div className="col-left">
                <div className="score-overview">
                    <div className="doughnut-wrapper">
                        <Doughnut 
                            data={doughnutData} 
                            options={{ plugins: { tooltip: { enabled: false }, legend: { display: false } } }} 
                        />
                        <div className="doughnut-center">
                            <motion.span 
                                className="big-score"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                            >
                                {data.overallScore}
                            </motion.span>
                            <span className="max-score">/ 9</span>
                        </div>
                    </div>
                    
                    <motion.div 
                        className="feedback-section"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                    >
                        <div className="feedback-badge">
                            {feedback.icon}
                            <span className={feedback.color}>{feedback.text}</span>
                        </div>
                    </motion.div>
                </div>
                
                <div className="radar-wrapper">
                    <Radar data={radarData} options={radarOptions} />
                </div>
            </div>

            {/* Right Column */}
            <div className="col-right">
                <h2 className="section-title">Skill Breakdown</h2>
                <div className="skills-list">
                    <SkillBar label="Pronunciation" score={data.skills.pronunciation} icon={<Mic size={20}/>} delay={0.1} />
                    <SkillBar label="Fluency" score={data.skills.fluency} icon={<Activity size={20}/>} delay={0.2} />
                    <SkillBar label="Vocabulary" score={data.skills.vocabulary} icon={<BookOpen size={20}/>} delay={0.3} />
                    <SkillBar label="Grammar" score={data.skills.grammar} icon={<Layers size={20}/>} delay={0.4} />
                </div>
                
                <motion.div 
                    className="summary-box"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 }}
                >
                    <h3>Performance Summary</h3>
                    <p>
                        Your overall speaking proficiency is rated at <strong>{data.overallScore}/9</strong>. 
                        You demonstrated {data.overallScore >= 7 ? "strong" : "moderate"} command of the language.
                        {data.skills.pronunciation < 6.5 && " Focus on clear articulation to improve intelligibility."}
                        {data.skills.fluency < 6.5 && " Try to reduce hesitation and improve speech flow."}
                        {data.skills.vocabulary >= 7 && " You showcased a good range of vocabulary."}
                        {data.skills.grammar >= 7 && " Your grammatical structures were mostly accurate."}
                    </p>
                </motion.div>
            </div>
        </div>
      </motion.div>
    </div>
  );
}

const SkillBar = ({ label, score, icon, delay }) => (
    <motion.div 
        className="skill-item"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 + delay }}
    >
        <div className="skill-info">
            <div className="skill-label">
                {icon}
                <span>{label}</span>
            </div>
            <span className="skill-score">{score} / 9</span>
        </div>
        <div className="bar-track">
            <motion.div 
                className="bar-fill" 
                initial={{ width: 0 }}
                animate={{ width: `${(score / 9) * 100}%` }}
                transition={{ duration: 1.2, delay: 0.5 + delay, ease: "circOut" }}
            />
        </div>
    </motion.div>
);

export default App;
