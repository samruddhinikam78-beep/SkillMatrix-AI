import React from 'react';
import {
  Search,
  Bell,
  ChevronRight
} from 'lucide-react';

export default function Topbar({ active }) {
  return (
    <header className="topbar">

      <div className="breadcrumbs">
        <span>Workspace</span>
        <ChevronRight size={13} />
        <b>{active}</b>
      </div>

      <div className="top-actions">

        <label className="top-search">
          <Search size={15} />
          <input placeholder="Search anything..." />
          <kbd>⌘ K</kbd>
        </label>

        <button className="icon-button" aria-label="Notifications">
          <Bell size={17} />
          <i />
        </button>

        <button className="avatar">SN</button>

      </div>

    </header>
  );
}