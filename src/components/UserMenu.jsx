import React from 'react';
import { User, LogOut, Info, MessageSquare, Key } from 'lucide-react';

export default function UserMenu({ open, onToggle, isDarkMode, onToggleDark, onOpenModal }) {
  return (
    <div style={{ position: 'relative' }}>
      <div 
        className="avatar" 
        onClick={onToggle}
      >
        A
      </div>
      
      {open && (
        <div className="dropdown-menu">
          <div className="dropdown-item" onClick={(e) => { e.stopPropagation(); onToggleDark(); }}>
            <span>Dark mode</span>
            <div className={`toggle-switch ${isDarkMode ? 'on' : ''}`} style={{ background: isDarkMode ? '#4caf50' : 'var(--border-color)' }}>
              <div style={{ transform: isDarkMode ? 'translateX(14px)' : 'translateX(0)', transition: 'transform 0.2s ease', width: '14px', height: '14px', background: 'white', borderRadius: '50%', position: 'absolute', top: '2px', left: '2px' }}></div>
            </div>
          </div>
          <div className="dropdown-item" onClick={() => onOpenModal('profile')}><span style={{display:'flex', gap:'8px', alignItems:'center'}}><User size={14}/> Profile</span></div>
          <div className="dropdown-item" onClick={() => onOpenModal('whatsnew')}><span style={{display:'flex', gap:'8px', alignItems:'center'}}>What's new</span> <span style={{color: '#d93025'}}>•</span></div>
          <div className="dropdown-item" onClick={() => onOpenModal('help')}><span style={{display:'flex', gap:'8px', alignItems:'center'}}><Info size={14}/> Help</span></div>
          <div className="dropdown-item" onClick={() => onOpenModal('feedback')}><span style={{display:'flex', gap:'8px', alignItems:'center'}}><MessageSquare size={14}/> Send feedback</span></div>
          <div className="dropdown-item" onClick={() => onOpenModal('shortcuts')}><span style={{display:'flex', gap:'8px', alignItems:'center'}}><Key size={14}/> Hints and shortcuts</span></div>
          <div style={{ borderTop: '1px solid var(--border-color)', margin: '4px 0' }}></div>
          <div className="dropdown-item" onClick={() => onOpenModal('logout')}><span style={{display:'flex', gap:'8px', alignItems:'center'}}><LogOut size={14}/> Logout</span></div>
        </div>
      )}
    </div>
  );
}
