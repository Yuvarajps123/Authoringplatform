import React from 'react';
import { Menu, Search, Bell } from 'lucide-react';
import Drawer from './Drawer';
import UserMenu from './UserMenu';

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
        
        <UserMenu
          open={dropdownOpen}
          onToggle={() => setDropdownOpen(!dropdownOpen)}
          isDarkMode={isDarkMode}
          onToggleDark={toggleDarkMode}
          onOpenModal={openModal}
        />
      </div>

      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        modules={['Dashboard', 'Authoring', 'Analytics', 'Settings']}
        activeModule={activeModule}
        onModuleSelect={(module) => {
          setActiveModule(module);
          setDrawerOpen(false);
        }}
      />
    </header>
  );
}
