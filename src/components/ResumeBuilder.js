import React, { useState, useEffect } from "react";
import "./ResumeBuilder.css";

/**
 * Multi-step Resume Builder (Step A)
 * Steps: 0 = Education, 1 = Personal, 2 = Experience, 3 = Skills, 4 = Summary, 5 = Preview
 *
 * This file is .js (works in React apps). Styling is scoped under .jw-resume-wizard so it
 * shouldn't change your site's colors. If you want to match JobWise theme exactly,
 * define the CSS variable --jw-accent in your main stylesheet.
 */

function ResumeBuilder() {
  const steps = ["Education", "Personal", "Experience", "Skills", "Summary", "Preview"];
  const [step, setStep] = useState(0);

  // Education (multi-entry)
  const emptyEdu = {
    degree: "",
    specialization: "",
    institution: "",
    startMonth: "",
    startYear: "",
    endMonth: "",
    endYear: "",
    grade: "",
    description: ""
  };
  const [educations, setEducations] = useState([{ ...emptyEdu }]);

  // Personal
  const [personal, setPersonal] = useState({
    fullName: "",
    email: "",
    phone: "",
    dob: "",
    address: "",
    city: "",
    state: "",
    country: "",
    pincode: ""
  });

  // Experience (multi-entry)
  const emptyExp = {
    title: "",
    company: "",
    location: "",
    startMonth: "",
    startYear: "",
    endMonth: "",
    endYear: "",
    currently: false,
    description: ""
  };
  const [experiences, setExperiences] = useState([{ ...emptyExp }]);

  // Other
  const [skills, setSkills] = useState("");
  const [certifications, setCertifications] = useState("");
  const [languages, setLanguages] = useState("");
  const [summary, setSummary] = useState("");

  // Load saved (optional) — doesn't overwrite if none
  useEffect(() => {
    try {
      const saved = localStorage.getItem("jw_resume_data");
      if (saved) {
        const data = JSON.parse(saved);
        if (data.educations) setEducations(data.educations);
        if (data.personal) setPersonal(data.personal);
        if (data.experiences) setExperiences(data.experiences);
        if (data.skills) setSkills(data.skills || "");
        if (data.certifications) setCertifications(data.certifications || "");
        if (data.languages) setLanguages(data.languages || "");
        if (data.summary) setSummary(data.summary || "");
      }
    } catch (e) {
      /* ignore parse errors */
    }
  }, []);

  // helpers: Education
  const updateEducation = (idx, field, value) => {
    setEducations((prev) => prev.map((ed, i) => (i === idx ? { ...ed, [field]: value } : ed)));
  };
  const addEducation = () => setEducations((prev) => [...prev, { ...emptyEdu }]);
  const removeEducation = (idx) => setEducations((prev) => prev.filter((_, i) => i !== idx));

  // personal
  const updatePersonal = (field, value) => setPersonal((p) => ({ ...p, [field]: value }));

  // experience
  const updateExperience = (idx, field, value) => {
    setExperiences((prev) => prev.map((ex, i) => (i === idx ? { ...ex, [field]: value } : ex)));
  };
  const addExperience = () => setExperiences((prev) => [...prev, { ...emptyExp }]);
  const removeExperience = (idx) => setExperiences((prev) => prev.filter((_, i) => i !== idx));

  // navigation
  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const saveLocal = () => {
    const payload = { educations, personal, experiences, skills, certifications, languages, summary };
    localStorage.setItem("jw_resume_data", JSON.stringify(payload));
  };

  const submitResume = () => {
    const payload = { educations, personal, experiences, skills, certifications, languages, summary };
    console.log("Resume payload:", payload);
    saveLocal(); // keep local copy until backend integration
    alert("Resume saved locally. (Integrate backend later)");
  };

  return (
    <div className="jw-resume-wizard">
      <header className="jw-header">
        <div className="jw-header-inner">
          <h2>Resume Builder</h2>
        </div>
      </header>

      <main className="jw-main">
        {/* Step indicator (small pills) */}
        <div className="jw-step-indicator">
          {steps.map((s, i) => (
            <div key={s} className={`jw-step-pill ${i === step ? "active" : ""}`}>
              {s}
            </div>
          ))}
        </div>

        <section className="jw-card">
          {/* === Education === */}
          {step === 0 && (
            <>
              <h3 className="jw-section-title">Education Details</h3>
              {educations.map((ed, idx) => (
                <div className="jw-multi" key={idx}>
                  <div className="jw-grid-2">
                    <input
                      value={ed.degree}
                      onChange={(e) => updateEducation(idx, "degree", e.target.value)}
                      placeholder="Degree / Course (e.g. BCA)"
                    />
                    <input
                      value={ed.specialization}
                      onChange={(e) => updateEducation(idx, "specialization", e.target.value)}
                      placeholder="Specialization (if any)"
                    />
                  </div>

                  <div className="jw-grid-2">
                    <input
                      value={ed.institution}
                      onChange={(e) => updateEducation(idx, "institution", e.target.value)}
                      placeholder="Institution / University"
                    />
                    <input
                      value={ed.grade}
                      onChange={(e) => updateEducation(idx, "grade", e.target.value)}
                      placeholder="Grade / Percentage (optional)"
                    />
                  </div>

                  <div className="jw-grid-2">
                    <input
                      value={ed.startMonth}
                      onChange={(e) => updateEducation(idx, "startMonth", e.target.value)}
                      placeholder="Start month (e.g. Aug)"
                    />
                    <input
                      value={ed.startYear}
                      onChange={(e) => updateEducation(idx, "startYear", e.target.value)}
                      placeholder="Start year (e.g. 2020)"
                    />
                  </div>

                  <div className="jw-grid-2">
                    <input
                      value={ed.endMonth}
                      onChange={(e) => updateEducation(idx, "endMonth", e.target.value)}
                      placeholder="End month"
                    />
                    <input
                      value={ed.endYear}
                      onChange={(e) => updateEducation(idx, "endYear", e.target.value)}
                      placeholder="End year or 'Present'"
                    />
                  </div>

                  <textarea
                    value={ed.description}
                    onChange={(e) => updateEducation(idx, "description", e.target.value)}
                    placeholder="Short description, important courses or achievements"
                  />

                  <div className="jw-multi-actions">
                    <button onClick={() => removeEducation(idx)} className="jw-btn jw-ghost" disabled={educations.length === 1}>
                      Remove
                    </button>
                  </div>
                </div>
              ))}

              <div className="jw-row">
                <button onClick={addEducation} className="jw-btn jw-outline">+ Add Education</button>
              </div>
            </>
          )}

          {/* === Personal === */}
          {step === 1 && (
            <>
              <h3 className="jw-section-title">Personal Details</h3>
              <div className="jw-grid-2">
                <input value={personal.fullName} onChange={(e) => updatePersonal("fullName", e.target.value)} placeholder="Full name" />
                <input value={personal.email} onChange={(e) => updatePersonal("email", e.target.value)} placeholder="Email" />
              </div>

              <div className="jw-grid-2">
                <input value={personal.phone} onChange={(e) => updatePersonal("phone", e.target.value)} placeholder="Phone" />
                <input value={personal.dob} onChange={(e) => updatePersonal("dob", e.target.value)} placeholder="Date of Birth (DD/MM/YYYY)" />
              </div>

              <textarea value={personal.address} onChange={(e) => updatePersonal("address", e.target.value)} placeholder="Full address" />

              <div className="jw-grid-2">
                <input value={personal.city} onChange={(e) => updatePersonal("city", e.target.value)} placeholder="City" />
                <input value={personal.state} onChange={(e) => updatePersonal("state", e.target.value)} placeholder="State" />
              </div>

              <div className="jw-grid-2">
                <input value={personal.country} onChange={(e) => updatePersonal("country", e.target.value)} placeholder="Country" />
                <input value={personal.pincode} onChange={(e) => updatePersonal("pincode", e.target.value)} placeholder="Pincode / Zip" />
              </div>
            </>
          )}

          {/* === Experience === */}
          {step === 2 && (
            <>
              <h3 className="jw-section-title">Experience Details</h3>
              {experiences.map((ex, idx) => (
                <div className="jw-multi" key={idx}>
                  <div className="jw-grid-2">
                    <input value={ex.title} onChange={(e) => updateExperience(idx, "title", e.target.value)} placeholder="Job title (e.g. Web Developer)" />
                    <input value={ex.company} onChange={(e) => updateExperience(idx, "company", e.target.value)} placeholder="Company name" />
                  </div>

                  <div className="jw-grid-2">
                    <input value={ex.location} onChange={(e) => updateExperience(idx, "location", e.target.value)} placeholder="Location (city)" />
                    <input type="text" value={ex.currently ? "Present" : `${ex.startMonth || ""} ${ex.startYear || ""}`} readOnly placeholder="Duration" />
                  </div>

                  <div className="jw-grid-2">
                    <input value={ex.startMonth} onChange={(e) => updateExperience(idx, "startMonth", e.target.value)} placeholder="Start month (e.g. Jun)" />
                    <input value={ex.startYear} onChange={(e) => updateExperience(idx, "startYear", e.target.value)} placeholder="Start year (e.g. 2021)" />
                  </div>

                  <div className="jw-grid-2">
                    <input value={ex.endMonth} onChange={(e) => updateExperience(idx, "endMonth", e.target.value)} placeholder="End month (or blank if present)" />
                    <input value={ex.endYear} onChange={(e) => updateExperience(idx, "endYear", e.target.value)} placeholder="End year" />
                  </div>

                  <textarea value={ex.description} onChange={(e) => updateExperience(idx, "description", e.target.value)} placeholder="Describe responsibilities & achievements" />

                  <div className="jw-multi-actions">
                    <button onClick={() => removeExperience(idx)} className="jw-btn jw-ghost" disabled={experiences.length === 1}>Remove</button>
                  </div>
                </div>
              ))}

              <div className="jw-row">
                <button onClick={addExperience} className="jw-btn jw-outline">+ Add Experience</button>
              </div>
            </>
          )}

          {/* === Skills & Certifications === */}
          {step === 3 && (
            <>
              <h3 className="jw-section-title">Skills & Certifications</h3>
              <input value={skills} onChange={(e) => setSkills(e.target.value)} placeholder="Skills (comma separated)" />
              <input value={certifications} onChange={(e) => setCertifications(e.target.value)} placeholder="Certifications (comma separated)" />
              <input value={languages} onChange={(e) => setLanguages(e.target.value)} placeholder="Languages (comma separated)" />
            </>
          )}

          {/* === Summary === */}
          {step === 4 && (
            <>
              <h3 className="jw-section-title">Professional Summary</h3>
              <textarea value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="Short professional summary / objective" />
            </>
          )}

          {/* === Preview === */}
          {step === 5 && (
            <>
              <h3 className="jw-section-title">Preview</h3>

              <div className="jw-preview">
                <div className="jw-preview-header">
                  <h2>{personal.fullName || "Your Name"}</h2>
                  <div className="jw-preview-contact">
                    {personal.email || "email@example.com"} {personal.phone ? ` | ${personal.phone}` : ""}
                  </div>
                </div>

                <section>
                  <h4>Summary</h4>
                  <p>{summary || "Short summary goes here."}</p>
                </section>

                <section>
                  <h4>Education</h4>
                  {educations.map((ed, i) => (
                    <div key={i} className="jw-preview-item">
                      <div className="jw-preview-item-title">{ed.degree} {ed.specialization ? `- ${ed.specialization}` : ""}</div>
                      <div className="jw-preview-item-meta">{ed.institution} • {ed.startMonth} {ed.startYear} - {ed.endMonth} {ed.endYear}</div>
                      <div>{ed.description}</div>
                    </div>
                  ))}
                </section>

                <section>
                  <h4>Experience</h4>
                  {experiences.map((ex, i) => (
                    <div key={i} className="jw-preview-item">
                      <div className="jw-preview-item-title">{ex.title} — {ex.company}</div>
                      <div className="jw-preview-item-meta">{ex.location} • {ex.startMonth} {ex.startYear} - {ex.endMonth} {ex.endYear}</div>
                      <div>{ex.description}</div>
                    </div>
                  ))}
                </section>

                <section>
                  <h4>Skills & Certifications</h4>
                  <p>{skills}</p>
                  <p>{certifications}</p>
                  <p><strong>Languages:</strong> {languages}</p>
                </section>

                <div className="jw-row jw-preview-actions">
                  <button className="jw-btn jw-outline" onClick={() => { setStep(0); }}>Edit From Education</button>
                  <button className="jw-btn jw-primary" onClick={submitResume}>Save / Submit</button>
                </div>
              </div>
            </>
          )}
        </section>

        {/* Navigation */}
        <nav className="jw-nav">
          <div>
            <button className="jw-btn jw-ghost" onClick={() => { back(); }} disabled={step === 0}>
              Back
            </button>
          </div>

          <div>
            {step < steps.length - 1 && (
              <button
                className="jw-btn jw-primary"
                onClick={() => {
                  // quick client-side minimal required-field check (example)
                  if (step === 0) {
                    // require at least one degree & institution
                    const ed0 = educations[0];
                    if (!ed0.degree || !ed0.institution) {
                      if (!window.confirm("Education seems incomplete. Continue anyway?")) return;
                    }
                  }
                  next();
                }}
              >
                Next
              </button>
            )}
            {step === steps.length - 1 && (
              <button className="jw-btn jw-primary" onClick={submitResume}>Submit</button>
            )}
          </div>
        </nav>
      </main>
    </div>
  );
}

export default ResumeBuilder;
