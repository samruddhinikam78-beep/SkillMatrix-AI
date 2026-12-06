
import React, { useMemo, useState } from 'react';
import {
  Brain, Target, TrendingUp, CheckCircle2,
  AlertCircle, Sparkles, ArrowRight, BookOpen
} from 'lucide-react';

import { careerData } from '../data/careerData';

export default function SkillAnalyzer() {
  const [role, setRole] = useState('Frontend Developer');
  const [input, setInput] = useState('HTML, CSS, JavaScript, Git');
  const [done, setDone] = useState(false);

  const skills = useMemo(
    () => input.split(',').map(x => x.trim().toLowerCase()).filter(Boolean),
    [input]
  );

  const required = careerData[role];
  const matched = required.filter(x => skills.includes(x.toLowerCase()));
  const missing = required.filter(x => !skills.includes(x.toLowerCase()));
  const score = Math.round(matched.length / required.length * 100);

  return (
    <div className="page">

      <PageIntro
        eyebrow="CAREER TOOLS / SKILL ANALYSIS"
        title="Skill Gap "
        accent="Analyzer"
        desc="Understand where you stand today and what to learn next to reach your career goal."
        icon={Brain}
      />

      <div className="stats-grid compact-stats">
        <MiniStat icon={Brain} label="Required Skills" value={required.length.toString().padStart(2,'0')} tone="purple"/>
        <MiniStat icon={CheckCircle2} label="Matched Skills" value={done ? matched.length : '--'} tone="green"/>
        <MiniStat icon={TrendingUp} label="Skills to Improve" value={done ? missing.length : '--'} tone="orange"/>
        <MiniStat icon={Target} label="Career Readiness" value={done ? `${score}%` : '--'} tone="blue"/>
      </div>

      <div className="two-column">
        <section className="panel form-panel">
          <PanelTitle
            title="Analyze Your Skills"
            desc="Choose a role and enter the skills you already know."
            icon={Sparkles}
          />

          <label className="field-label">Target career role</label>

          <select
            className="field"
            value={role}
            onChange={e => {
              setRole(e.target.value);
              setDone(false);
            }}
          >
            {Object.keys(careerData).map(x => (
              <option key={x}>{x}</option>
            ))}
          </select>

          <label className="field-label">Your current skills</label>

          <textarea
            className="field textarea"
            value={input}
            onChange={e => {
              setInput(e.target.value);
              setDone(false);
            }}
            placeholder="Example: HTML, CSS, JavaScript, React"
          />

          <p className="field-hint">
            <AlertCircle size={13}/>
            Separate skills with commas. Use common skill names.
          </p>

          <button
            className="primary-btn full"
            onClick={() => {
              if (skills.length) setDone(true);
              else alert('Please enter at least one skill.');
            }}
          >
            <Sparkles size={16}/>
            Analyze My Skills
            <ArrowRight size={15}/>
          </button>
        </section>

        <section className="panel score-panel">
          <PanelTitle
            title="Skill Match Overview"
            desc="Your current match for the selected role."
          />

          <div className="score-ring" style={{'--score':`${done ? score : 0}%`}}>
            <div>
              <b>{done ? `${score}%` : '0%'}</b>
              <span>Match score</span>
            </div>
          </div>

          <div className="score-key">
            <div>
              <i className="key-dot purple-dot"/>
              Matched skills
              <b>{done ? matched.length : 0}</b>
            </div>
            <div>
              <i className="key-dot orange-dot"/>
              Skills to learn
              <b>{done ? missing.length : 0}</b>
            </div>
          </div>

          <div className="score-message">
            <Sparkles size={15}/>
            {done
              ? (score >= 75
                ? 'Great progress! Keep building practical projects.'
                : 'You have a clear learning path ahead. Start with the missing skills below.')
              : 'Run your analysis to see your personalized match score.'}
          </div>
        </section>
      </div>

      <div className="two-column results-columns">
        <SkillList
          title="Your Matched Skills"
          desc="Skills you already have"
          items={done ? matched : []}
          good
        />

        <SkillList
          title="Skills to Improve"
          desc="Recommended skills for your target role"
          items={done ? missing : []}
        />
      </div>

      <section className="panel tip-panel">
        <div className="tip-icon"><BookOpen size={19}/></div>
        <div>
          <h3>Make your next move count</h3>
          <p>Focus on one missing skill at a time, practice it with a small project, and update your skill list as you progress.</p>
        </div>
      </section>

    </div>
  );
}

function MiniStat({icon:Icon,label,value,tone}) {
  return (
    <div className="stat-card mini-stat">
      <div className="stat-top">
        <span>{label}</span>
        <div className={`stat-icon ${tone}`}>
          <Icon size={17}/>
        </div>
      </div>
      <strong>{value}</strong>
    </div>
  );
}

function PageIntro({eyebrow,title,accent,desc,icon:Icon}) {
  return (
    <div className="page-intro">
      <div>
        <div className="eyebrow"><span/>{eyebrow}</div>
        <h1>{title}<em>{accent}</em></h1>
        <p>{desc}</p>
      </div>
      <div className="intro-icon"><Icon size={26}/></div>
    </div>
  );
}

function PanelTitle({title,desc,icon:Icon}) {
  return (
    <div className="panel-heading">
      <div>
        <h3>{title}</h3>
        <p>{desc}</p>
      </div>
      {Icon && <div className="soft-icon"><Icon size={18}/></div>}
    </div>
  );
}

function SkillList({title,desc,items,good}) {
  return (
    <section className="panel">
      <PanelTitle title={title} desc={desc}/>

      {items.length ? (
        <div className="skill-list">
          {items.map(x => (
            <div className={`skill-row ${good ? 'good' : ''}`} key={x}>
              {good ? <CheckCircle2 size={16}/> : <AlertCircle size={16}/>}
              <span>{x}</span>
              <small>{good ? 'Matched' : 'To learn'}</small>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Target size={22}/>
          <p>Run your skill analysis to see results here.</p>
        </div>
      )}
    </section>
  );
}
