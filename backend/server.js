const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Mock Data (Option 1 as per requirements)
const studentData = {
    studentId: "a497b39391",
    overallScore: 7,
    maxScore: 9,
    skills: {
        pronunciation: 7.5,
        fluency: 6.5,
        vocabulary: 7.0,
        grammar: 7.0
    },
    percentile: 85,
    submissionDate: new Date().toISOString()
};

// API Endpoint to get report
app.get('/api/report', (req, res) => {
    res.json(studentData);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
