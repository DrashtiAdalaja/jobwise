import React from 'react';
import './ResumeHistory.css';

const resumeData = [
  {
    id: 1,
    title: 'Frontend Developer Resume',
    date: '2025-07-25',
    fileUrl: '/resumes/frontend-dev.pdf',
  },
  {
    id: 2,
    title: 'UI/UX Designer Resume',
    date: '2025-07-20',
    fileUrl: '/resumes/uiux-designer.pdf',
  },
];

function ResumeHistory() {
  return (
    <div className="resume-history-container">
      <h2>Resume History</h2>
      <ul className="resume-list">
        {resumeData.map((resume) => (
          <li key={resume.id} className="resume-item">
            <div>
              <h3>{resume.title}</h3>
              <p>Date: {resume.date}</p>
            </div>
            <div>
              <a href={resume.fileUrl} download className="download-btn">Download</a>
              <a href={resume.fileUrl} target="_blank" rel="noopener noreferrer" className="preview-btn">Preview</a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ResumeHistory;