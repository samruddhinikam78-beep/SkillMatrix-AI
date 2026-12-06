
import React from 'react';
import {
  TrendingUp, Briefcase, ChartNoAxesCombined,
  Lightbulb, ArrowUpRight
} from 'lucide-react';

const roles = [
  ['Frontend Developer', 'High', 'React · JavaScript · CSS'],
  ['Data Analyst', 'High', 'SQL · Excel · Power BI'],
  ['Backend Developer', 'Growing', 'Node.js · APIs · Databases'],
  ['AI Engineer', 'Growing', 'Python · ML · Data'],
  ['UI/UX Designer', 'Steady', 'Figma · Research · Prototyping']
];

export default function MarketInsights() {
  return (
    <div className="page">

      <div className="page-intro">
        <div>
          <div className="eyebrow">
            <span/> CAREER INTELLIGENCE / MARKET TRENDS
          </div>
          <h1>Market <em>Insights</em></h1>
          <p>Explore sample career trends and skills to consider while planning your learning.</p>
        </div>
        <div className="intro-icon"><TrendingUp size={26}/></div>
      </div>

      <div className="stats-grid compact-stats">

        <div className="stat-card">
          <div className="stat-top">
            <span>Roles Tracked</span>
            <div className="stat-icon purple"><Briefcase size={17}/></div>
          </div>
          <strong>05</strong>
          <small>Sample career categories</small>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>In-demand Skills</span>
            <div className="stat-icon blue"><ChartNoAxesCombined size={17}/></div>
          </div>
          <strong>18</strong>
          <small>Across selected roles</small>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>Learning Focus</span>
            <div className="stat-icon orange"><Lightbulb size={17}/></div>
          </div>
          <strong>03</strong>
          <small>Suggested focus areas</small>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>Career Areas</span>
            <div className="stat-icon green"><TrendingUp size={17}/></div>
          </div>
          <strong>05</strong>
          <small>Explore your options</small>
        </div>

      </div>

      <section className="panel market-panel">
        <div className="panel-heading">
          <div>
            <h3>Career role snapshot</h3>
            <p>Illustrative trends for learning guidance, not live job-market statistics.</p>
          </div>
          <span className="status-pill">SAMPLE DATA</span>
        </div>

        <div className="market-list">
          {roles.map(([name, demand, skills]) => (
            <div className="market-row" key={name}>
              <div className="market-role-icon">
                <Briefcase size={18}/>
              </div>

              <div className="market-role">
                <b>{name}</b>
                <small>{skills}</small>
              </div>

              <span className={`demand-pill ${demand === 'High' ? 'high' : ''}`}>
                {demand} demand
              </span>

              <ArrowUpRight size={16}/>
            </div>
          ))}
        </div>
      </section>

      <div className="tip-panel panel">
        <div className="tip-icon"><Lightbulb size={19}/></div>
        <div>
          <h3>Turn market signals into a learning plan</h3>
          <p>Choose a role that interests you, compare its required skills, then build projects to demonstrate your progress.</p>
        </div>
      </div>

    </div>
  );
}
