import React from 'react';

import {
  Brain,
  LayoutDashboard,
  Target,
  BookOpen,
  FileText,
  TrendingUp,
  UserRound,
  ChevronDown,
  Award
} from 'lucide-react';

const groups = [
  {
    label: 'OVERVIEW',
    items: [
      { name: 'Dashboard', icon: LayoutDashboard }
    ]
  },
  {
    label: 'CAREER TOOLS',
    items: [
      { name: 'Skill Analyzer', icon: Brain, tag: 'NEW' },
      { name: 'Learning Path', icon: BookOpen },
      { name: 'Resume Analyzer', icon: FileText },
      { name: 'Market Insights', icon: TrendingUp }
    ]
  },
  {
    label: 'ACCOUNT',
    items: [
      { name: 'My Profile', icon: UserRound }
    ]
  }
];

export default function Sidebar({ active, onNavigate }) {
  return (
    <aside className="sidebar">

      <div className="brand">
        <div className="brand-mark">
          <Brain size={22} />
        </div>

        <div>
          <b>SKILLMATRIX<span>AI</span></b>
          <small>CAREER INTELLIGENCE</small>
        </div>
      </div>

      <button className="workspace">
        <span className="workspace-avatar">S</span>

        <span>
          <b>Student Workspace</b>
          <small>Free Plan</small>
        </span>

        <ChevronDown size={14} />
      </button>

      <nav>
        {groups.map(group => (
          <div className="nav-group" key={group.label}>

            <p>{group.label}</p>

            {group.items.map(item => (
              <button
                key={item.name}
                onClick={() => onNavigate(item.name)}
                className={`nav-item ${
                  active === item.name ? 'active' : ''
                }`}
              >
                <item.icon size={17} />

                <span>{item.name}</span>

                {item.tag && <em>{item.tag}</em>}
              </button>
            ))}

          </div>
        ))}
      </nav>

      <div className="sidebar-promo">
        <Award size={22} />

        <b>Unlock your potential</b>

        <p>
          Explore your career growth with SkillMatrix AI.
        </p>

        <button onClick={() => onNavigate('Learning Path')}>
          Explore roadmap <span>→</span>
        </button>
      </div>

      <div className="sidebar-bottom">
        <span className="online-dot" />
        Your career journey starts here
      </div>

    </aside>
  );
}