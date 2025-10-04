import React, { useState } from 'react';
import './JobMatcher.css';

const jobData = [
  { title: 'Frontend Developer', skills: ['html', 'css', 'javascript'] },
  { title: 'Backend Developer', skills: ['nodejs', 'express', 'mongodb'] },
  { title: 'Data Analyst', skills: ['excel', 'python', 'sql'] },
  { title: 'UI/UX Designer', skills: ['figma', 'adobe xd', 'creativity'] }
];

function JobMatcher() {
  const [inputSkills, setInputSkills] = useState('');
  const [matchedJobs, setMatchedJobs] = useState([]);
  const [searched, setSearched] = useState(false);

  const handleMatchJobs = () => {
    const userSkills = inputSkills
      .toLowerCase()
      .split(',')
      .map(skill => skill.trim())
      .filter(skill => skill); // Remove empty entries

    const filteredJobs = jobData.filter(job =>
      job.skills.some(skill => userSkills.includes(skill.toLowerCase()))
    );

    setMatchedJobs(filteredJobs);
    setSearched(true);
  };

  return (
    <div className="job-matcher-container">
      <h2>Job Matcher</h2>
      <input
        type="text"
        placeholder="Enter your skills (e.g. HTML, CSS, JavaScript)"
        value={inputSkills}
        onChange={(e) => setInputSkills(e.target.value)}
      />
      <button onClick={handleMatchJobs}>Find Jobs</button>

      <div className="matched-jobs">
        {searched ? (
          matchedJobs.length > 0 ? (
            matchedJobs.map((job, index) => (
              <div key={index} className="job-card">
                <h3>{job.title}</h3>
                <p>
                  <strong>Required Skills:</strong> {job.skills.join(', ')}
                </p>
              </div>
            ))
          ) : (
            <p>No jobs matched your skills. Try different or more skills.</p>
          )
        ) : (
          <p>Enter your skills and click "Find Jobs" to see matching roles.</p>
        )}
      </div>
    </div>
  );
}

export default JobMatcher;
