
import React, { useState } from 'react';
import {
  BookOpen, CheckCircle2, Circle, Clock,
  Target, Sparkles, ArrowRight
} from 'lucide-react';

import { careerData, roadmapData } from '../data/careerData';

export default function LearningPath() {
  const [role, setRole] = useState('Frontend Developer');
  const [completed, setCompleted] = useState({});

  const steps = roadmapData[role];
  const count = steps.filter((_, i) => completed[`${role}-${i}`]).length;
  const progress = Math.round(count / steps.length * 100);

  return (
    <div className="page">

      <div className="page-intro">
        <div>
          <div className="eyebrow">
            <span/> CAREER DEVELOPMENT / ROADMAP
          </div>
          <h1>Learning <em>Path</em></h1>
          <p>A practical step-by-step roadmap to build the skills your target career needs.</p>
        </div>
        <div className="intro-icon"><BookOpen size={26}/></div>
      </div>

      <div className="two-column roadmap-top">

        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>Choose your career goal</h3>
              <p>Your roadmap updates based on your selection.</p>
            </div>
            <Target size={20} color="#7058ef"/>
          </div>

          <select
            className="field"
            value={role}
            onChange={e => setRole(e.target.value)}
          >
            {Object.keys(careerData).map(x => (
              <option key={x}>{x}</option>
            ))}
          </select>

          <div className="roadmap-meta">
            <span><BookOpen size={14}/> {steps.length} learning modules</span>
            <span><Clock size={14}/> About 6–9 weeks</span>
          </div>
        </section>

        <section className="panel progress-panel">
          <div className="panel-heading">
            <div>
              <h3>Your learning progress</h3>
              <p>Keep moving forward, one step at a time.</p>
            </div>
            <div className="soft-icon"><Sparkles size={18}/></div>
          </div>

          <div className="progress-number">
            {progress}% <small>completed</small>
          </div>

          <div className="progress-track large">
            <i style={{width:`${progress}%`}}/>
          </div>

          <p className="muted-note">
            {count} of {steps.length} modules completed
          </p>
        </section>
      </div>

      <section className="panel roadmap-panel">
        <div className="panel-heading">
          <div>
            <h3>{role} roadmap</h3>
            <p>Mark each module complete when you finish it.</p>
          </div>
          <span className="status-pill">{count}/{steps.length} DONE</span>
        </div>

        <div className="roadmap-list">
          {steps.map((step, i) => {
            const key = `${role}-${i}`;
            const isDone = !!completed[key];

            return (
              <div
                className={`roadmap-step ${isDone ? 'is-done' : ''}`}
                key={key}
              >
                <div className="step-marker">
                  {isDone
                    ? <CheckCircle2 size={19}/>
                    : <Circle size={19}/>}
                </div>

                <div className="step-content">
                  <div className="step-kicker">
                    MODULE {String(i + 1).padStart(2, '0')}
                  </div>
                  <h4>{step.title}</h4>
                  <p>{step.detail}</p>
                  <span><Clock size={13}/> {step.duration}</span>
                </div>

                <button
                  className={isDone ? 'completed-btn' : 'step-btn'}
                  onClick={() => setCompleted(old => ({
                    ...old,
                    [key]: !old[key]
                  }))}
                >
                  {isDone ? 'Completed' : 'Mark complete'}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      <div className="tip-panel panel">
        <div className="tip-icon"><Sparkles size={19}/></div>
        <div>
          <h3>Small consistent steps create progress</h3>
          <p>Build a mini project after every few modules so you can apply what you learn.</p>
        </div>
        <ArrowRight size={18}/>
      </div>

    </div>
  );
}
    