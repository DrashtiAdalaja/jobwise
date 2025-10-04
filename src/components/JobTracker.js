
import React, { useState } from 'react';
import './JobTracker.css';

const JobTracker = () => {
  const [jobApplications, setJobApplications] = useState([
    {
      company: 'Google',
      position: 'Frontend Developer',
      status: 'Applied',
    },
    {
      company: 'Microsoft',
      position: 'Backend Developer',
      status: 'Interview Scheduled',
    },
    {
      company: 'Amazon',
      position: 'Software Engineer',
      status: 'Offer Received',
    },
  ]);

  return (
    <section className="tracker-section">
      <h2 className="tracker-title">📍 Application Tracker</h2>
      <div className="tracker-container">
        {jobApplications.map((job, index) => (
          <div
            className={"job-card " + job.status.toLowerCase().replace(/ /g, '-')}
            key={index}
          >
            <h3>{job.company}</h3>
            <p><strong>Position:</strong> {job.position}</p>
            <p><strong>Status:</strong> {job.status}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default JobTracker;