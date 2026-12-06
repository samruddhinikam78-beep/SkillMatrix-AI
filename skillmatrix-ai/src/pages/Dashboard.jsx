
import React from 'react';
import {
  Brain, Target, TrendingUp, Clock,
  ArrowUpRight, Sparkles, ArrowRight
} from 'lucide-react';

import {
  AreaChart, Area, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';

const trend = [
  { month: 'Jan', demand: 35, supply: 22 },
  { month: 'Feb', demand: 48, supply: 30 },
  { month: 'Mar', demand: 42, supply: 34 },
  { month: 'Apr', demand: 60, supply: 38 },
  { month: 'May', demand: 55, supply: 42 },
  { month: 'Jun', demand: 75, supply: 48 },
  { month: 'Jul', demand: 85, supply: 56 }
];

const gaps = [
  { name: 'Technical', value: 45 },
  { name: 'Soft Skills', value: 25 },
  { name: 'Tools', value: 30 }
];

const colors = ['#725cf1', '#42a0f4', '#f5ad59'];

export default function Dashboard({ navigate }) {
  return (
    <div className="page dashboard-page">

      <div className="welcome-row">
        <div>
          <div className="eyebrow">
            <span /> YOUR CAREER INTELLIGENCE HUB
          </div>
          <h1>Welcome back, <span>Student!</span></h1>
          <p>Track your skills, discover opportunities and build your future.</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => navigate('Skill Analyzer')}
        >
          <Brain size={16} />
          Analyze My Skills
          <ArrowUpRight size={16} />
        </button>
      </div>

      <div className="stats-grid">
        <Stat icon={Brain} label="Total Skills" value="24" note="12% vs last month" tone="purple"/>
        <Stat icon={Target} label="Skill Match Score" value="78%" note="8.5% vs last month" tone="blue"/>
        <Stat icon={TrendingUp} label="Skills to Improve" value="08" note="2 skills since last review" tone="orange"/>
        <Stat icon={Clock} label="Learning Hours" value="42 hrs" note="16% vs last month" tone="green"/>
      </div>

      <div className="dashboard-charts">

        <section className="panel chart-panel">
          <div className="panel-heading">
            <div>
              <h3>Market Demand Analytics</h3>
              <p>Skill demand vs talent availability</p>
            </div>
            <select defaultValue="7 months">
              <option>7 months</option>
              <option>30 days</option>
              <option>12 months</option>
            </select>
          </div>

          <div className="chart-legend">
            <span><i className="legend-purple"/> Skill Demand</span>
            <span><i className="legend-blue"/> Talent Supply</span>
          </div>

          <div className="line-chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trend} margin={{top:8,right:8,left:-20,bottom:0}}>
                <defs>
                  <linearGradient id="demandFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#725cf1" stopOpacity={.16}/>
                    <stop offset="100%" stopColor="#725cf1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#edf0f7" strokeDasharray="4 4" vertical={false}/>
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{fontSize:10,fill:'#8794ae'}}/>
                <YAxis tickLine={false} axisLine={false} tick={{fontSize:10,fill:'#8794ae'}}/>
                <Tooltip/>
                <Area type="monotone" dataKey="demand" stroke="#725cf1" strokeWidth={2.5} fill="url(#demandFill)"/>
                <Line type="monotone" dataKey="supply" stroke="#42a0f4" strokeWidth={2} dot={false}/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="panel gap-panel">
          <div className="panel-heading">
            <div>
              <h3>Skill Gap Distribution</h3>
              <p>Areas requiring improvement</p>
            </div>
          </div>

          <div className="donut-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={gaps}
                  dataKey="value"
                  innerRadius={58}
                  outerRadius={82}
                  paddingAngle={3}
                  startAngle={90}
                  endAngle={-270}
                >
                  {gaps.map((entry,index) => (
                    <Cell key={entry.name} fill={colors[index]}/>
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="donut-center">
              <b>100%</b>
              <span>Gap Areas</span>
            </div>
          </div>

          <div className="gap-legend">
            {gaps.map((g,i) => (
              <div key={g.name}>
                <span>
                  <i style={{background:colors[i]}}/>
                  {g.name}
                </span>
                <b>{g.value}%</b>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="bottom-grid">
        <section className="panel skill-panel">
          <div className="panel-heading">
            <div>
              <h3>Your Skill Snapshot</h3>
              <p>Recently reviewed skills</p>
            </div>
            <button className="text-btn" onClick={() => navigate('Skill Analyzer')}>
              View all <ArrowRight size={14}/>
            </button>
          </div>

          {[
            ['HTML & CSS',90],
            ['JavaScript',76],
            ['React',62],
            ['Communication',84]
          ].map(([name,val]) => (
            <div className="skill-progress" key={name}>
              <div>
                <span>{name}</span>
                <b>{val}%</b>
              </div>
              <div className="progress-track">
                <i style={{width:`${val}%`}}/>
              </div>
            </div>
          ))}
        </section>

        <section className="panel recommendation-panel">
          <div className="recommend-icon"><Sparkles size={19}/></div>
          <h3>Ready for your next step?</h3>
          <p>Get a personalized learning roadmap based on your career goal and current skills.</p>
          <button className="primary-btn small" onClick={() => navigate('Learning Path')}>
            Explore Learning Path <ArrowRight size={15}/>
          </button>
        </section>
      </div>

    </div>
  );
}

function Stat({icon:Icon,label,value,note,tone}) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{label}</span>
        <div className={`stat-icon ${tone}`}>
          <Icon size={18}/>
        </div>
      </div>
      <strong>{value}</strong>
      <small><span>↗</span> {note}</small>
    </div>
  );
}
