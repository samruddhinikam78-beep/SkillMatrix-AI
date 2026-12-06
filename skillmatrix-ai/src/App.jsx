import React, { useState } from 'react';

import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';

import Dashboard from './pages/Dashboard';
import SkillAnalyzer from './pages/SkillAnalyzer';
import LearningPath from './pages/LearningPath';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import MarketInsights from './pages/MarketInsights';
import Profile from './pages/Profile';

import './App.css';

const pages = {
  'Dashboard': Dashboard,
  'Skill Analyzer': SkillAnalyzer,
  'Learning Path': LearningPath,
  'Resume Analyzer': ResumeAnalyzer,
  'Market Insights': MarketInsights,
  'My Profile': Profile
};

export default function App() {
  const [active, setActive] = useState('Dashboard');

  const Page = pages[active] || Dashboard;

  return (
    <div className="app-shell">

      <Sidebar
        active={active}
        onNavigate={setActive}
      />

      <div className="main-shell">

        <Topbar active={active} />

        <main className="main-content">
          <Page navigate={setActive} />
        </main>

      </div>

    </div>
  );
}