
import React, { useState } from 'react';
import {
  UserRound, Mail, GraduationCap,
  MapPin, Save, ShieldCheck
} from 'lucide-react';

export default function Profile() {
  const [name, setName] = useState('Student');
  const [email, setEmail] = useState('student@example.com');
  const [education, setEducation] = useState('Diploma Student');
  const [goal, setGoal] = useState('Frontend Developer');
  const [saved, setSaved] = useState(false);

  return (
    <div className="page">

      <div className="page-intro">
        <div>
          <div className="eyebrow">
            <span/> ACCOUNT / PERSONAL DETAILS
          </div>
          <h1>My <em>Profile</em></h1>
          <p>Manage your learning profile and career preferences.</p>
        </div>
        <div className="intro-icon"><UserRound size={26}/></div>
      </div>

      <div className="profile-layout">

        <section className="panel profile-card">
          <div className="profile-avatar">SN</div>
          <h2>{name || 'Student'}</h2>
          <p>{goal}</p>
          <span className="status-pill">
            <ShieldCheck size={13}/> STUDENT WORKSPACE
          </span>

          <div className="profile-divider"/>

          <div className="profile-detail">
            <GraduationCap size={16}/> {education}
          </div>

          <div className="profile-detail">
            <Mail size={16}/> {email}
          </div>

          <div className="profile-detail">
            <MapPin size={16}/> India
          </div>
        </section>

        <section className="panel profile-form">
          <div className="panel-heading">
            <div>
              <h3>Personal information</h3>
              <p>Update the details used in your workspace.</p>
            </div>
          </div>

          <label className="field-label">Full name</label>
          <input
            className="field"
            value={name}
            onChange={e => {
              setName(e.target.value);
              setSaved(false);
            }}
          />

          <label className="field-label">Email address</label>
          <input
            className="field"
            type="email"
            value={email}
            onChange={e => {
              setEmail(e.target.value);
              setSaved(false);
            }}
          />

          <label className="field-label">Education</label>
          <input
            className="field"
            value={education}
            onChange={e => {
              setEducation(e.target.value);
              setSaved(false);
            }}
          />

          <label className="field-label">Career goal</label>
          <select
            className="field"
            value={goal}
            onChange={e => {
              setGoal(e.target.value);
              setSaved(false);
            }}
          >
            {[
              'Frontend Developer',
              'Backend Developer',
              'Data Analyst',
              'AI Engineer',
              'Full Stack Developer'
            ].map(x => <option key={x}>{x}</option>)}
          </select>

          <button className="primary-btn save-btn" onClick={() => setSaved(true)}>
            <Save size={16}/> Save changes
          </button>

          {saved && (
            <p className="saved-message">
              Your profile changes are saved in this page session.
            </p>
          )}
        </section>

      </div>
    </div>
  );
}
