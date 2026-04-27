import React, { useState, useEffect } from 'react';
import { Menu, Search, Bell, X, User, LogOut, Info, MessageSquare, Key } from 'lucide-react';
import { useStore } from '../store';

export default function Header() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  const activeModule = useStore(state => state.activeModule);
  const setActiveModule = useStore(state => state.setActiveModule);
  const searchQuery = useStore(state => state.searchQuery);
  const setSearchQuery = useStore(state => state.setSearchQuery);

  const [activeModal, setActiveModal] = useState(null); // 'profile', 'logout', 'help', etc

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const openModal = (type) => {
    setDropdownOpen(false);
    setActiveModal(type);
  };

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

      {/* Global Modals */}
      {activeModal && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">
                {activeModal === 'invite' && 'Invite Team Member'}
                {activeModal === 'notifications' && 'Notifications'}
                {activeModal === 'profile' && 'User Profile'}
                {activeModal === 'logout' && 'Confirm Logout'}
                {activeModal === 'help' && 'Help Center'}
                {activeModal === 'feedback' && 'Send Feedback'}
                {activeModal === 'whatsnew' && 'What\'s New'}
                {activeModal === 'shortcuts' && 'Keyboard Shortcuts'}
              </h2>
              <button className="modal-close" onClick={() => setActiveModal(null)}>
                <X size={20} />
              </button>
            </div>
            
            <div className="modal-body">
              {activeModal === 'invite' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <p style={{ margin: 0, fontSize: '14px' }}>Invite a new member to collaborate on this authoring platform.</p>
                  <div>
                    <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: 600 }}>Email Address</label>
                    <input type="email" placeholder="colleague@company.com" style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: 600 }}>Role</label>
                    <select style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
                      <option>Editor</option>
                      <option>Viewer</option>
                      <option>Admin</option>
                    </select>
                  </div>
                </div>
              )}
              {activeModal === 'notifications' && 'You have no new notifications at this time.'}
              {activeModal === 'profile' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '8px' }}>
                    <div className="avatar" style={{ width: '64px', height: '64px', fontSize: '24px' }}>A</div>
                    <div>
                      <h3 style={{ margin: 0, color: 'var(--text-primary)' }}>Admin User</h3>
                      <p style={{ margin: 0, color: 'var(--text-secondary)' }}>admin@dfln.com</p>
                    </div>
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: 600 }}>Display Name</label>
                    <input type="text" defaultValue="Admin User" style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
                  </div>
                </div>
              )}
              {activeModal === 'logout' && 'Are you sure you want to log out of your current session?'}
              {activeModal === 'help' && 'Search our knowledge base or contact support for assistance.'}
              {activeModal === 'feedback' && (
                <textarea placeholder="Tell us what you think..." style={{ width: '100%', minHeight: '100px', padding: '8px', borderRadius: '4px', border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)', resize: 'vertical' }}></textarea>
              )}
              {activeModal === 'whatsnew' && 'We just added an amazing new WYSIWYG editor and beautiful dark mode support!'}
              {activeModal === 'shortcuts' && (
                <ul style={{ paddingLeft: '20px', lineHeight: '2' }}>
                  <li><strong>Ctrl + B</strong>: Bold</li>
                  <li><strong>Ctrl + I</strong>: Italic</li>
                  <li><strong>Ctrl + Z</strong>: Undo</li>
                </ul>
              )}
            </div>
            
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setActiveModal(null)}>
                {activeModal === 'profile' || activeModal === 'feedback' || activeModal === 'invite' ? 'Cancel' : 'Close'}
              </button>
              {(activeModal === 'profile' || activeModal === 'feedback') && (
                <button className="btn btn-primary" onClick={() => setActiveModal(null)}>Save</button>
              )}
              {activeModal === 'invite' && (
                <button className="btn btn-primary" onClick={() => setActiveModal(null)}>Send Invite</button>
              )}
              {activeModal === 'logout' && (
                <button className="btn btn-primary" onClick={() => setActiveModal(null)}>Log Out</button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
