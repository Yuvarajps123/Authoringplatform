import React from 'react';
import { Menu, Search, Bell, X, User, LogOut, Info, MessageSquare, Key } from 'lucide-react';

export default function Header({
  drawerOpen,
  setDrawerOpen,
  searchQuery,
  setSearchQuery,
  dropdownOpen,
  setDropdownOpen,
  isDarkMode,
  toggleDarkMode,
  openModal,
  activeModule,
  setActiveModule
}) {
  return (
    <header className="app-header">
      <div className="header-left">
        <button className="icon-btn" onClick={() => setDrawerOpen(true)}>
          <Menu size={20} />
        </button>
        <div className="search-bar">
          <Search size={16} color="var(--text-secondary)" />
          <input 
            type="text" 
            placeholder="Search..." 
            value={searchQuery || ''}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
      
      <div className="header-right">
        <button className="invite-btn" onClick={() => openModal('invite')}>
          INVITE TEAM MEMBER
        </button>
        <button className="icon-btn" onClick={() => openModal('notifications')}>
          <Bell size={18} />
        </button>
        
        <div style={{ position: 'relative' }}>
          <div 
            className="avatar" 
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            A
          </div>
          
          {dropdownOpen && (
            <div className="dropdown-menu">
              <div className="dropdown-item" onClick={(e) => { e.stopPropagation(); toggleDarkMode(); }}>
                <span>Dark mode</span>
                <div className={`toggle-switch ${isDarkMode ? 'on' : ''}`} style={{ background: isDarkMode ? '#4caf50' : 'var(--border-color)' }}>
                  <div style={{ transform: isDarkMode ? 'translateX(14px)' : 'translateX(0)', transition: 'transform 0.2s ease', width: '14px', height: '14px', background: 'white', borderRadius: '50%', position: 'absolute', top: '2px', left: '2px' }}></div>
                </div>
              </div>
              <div className="dropdown-item" onClick={() => openModal('profile')}><span style={{display:'flex', gap:'8px', alignItems:'center'}}><User size={14}/> Profile</span></div>
              <div className="dropdown-item" onClick={() => openModal('whatsnew')}><span style={{display:'flex', gap:'8px', alignItems:'center'}}>What's new</span> <span style={{color: '#d93025'}}>•</span></div>
              <div className="dropdown-item" onClick={() => openModal('help')}><span style={{display:'flex', gap:'8px', alignItems:'center'}}><Info size={14}/> Help</span></div>
              <div className="dropdown-item" onClick={() => openModal('feedback')}><span style={{display:'flex', gap:'8px', alignItems:'center'}}><MessageSquare size={14}/> Send feedback</span></div>
              <div className="dropdown-item" onClick={() => openModal('shortcuts')}><span style={{display:'flex', gap:'8px', alignItems:'center'}}><Key size={14}/> Hints and shortcuts</span></div>
              <div style={{ borderTop: '1px solid var(--border-color)', margin: '4px 0' }}></div>
              <div className="dropdown-item" onClick={() => openModal('logout')}><span style={{display:'flex', gap:'8px', alignItems:'center'}}><LogOut size={14}/> Logout</span></div>
            </div>
          )}
        </div>
      </div>

      {/* Drawer Overlay */}
      {drawerOpen && <div className="drawer-overlay" onClick={() => setDrawerOpen(false)}></div>}
      
      {/* Drawer Content */}
      <div className={`drawer-content ${drawerOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <h2 style={{ fontSize: '18px', margin: 0 }}>Modules</h2>
          <button className="icon-btn" onClick={() => setDrawerOpen(false)}>
            <X size={20} />
          </button>
        </div>
        
        {['Dashboard', 'Authoring', 'Analytics', 'Settings'].map((module) => {
          const isActive = activeModule === module;
          return (
            <div 
              key={module}
              className="drawer-item" 
              style={isActive ? { background: 'rgba(217, 48, 37, 0.05)', color: '#d93025', fontWeight: 500 } : {}}
              onClick={() => {
                setActiveModule(module);
                setDrawerOpen(false);
              }}
            >
              {module}
            </div>
          );
        })}
      </div>
    </header>
  );
}
