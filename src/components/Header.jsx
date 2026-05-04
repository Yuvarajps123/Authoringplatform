import React from 'react';
import { Menu, Search, Bell } from 'lucide-react';
import Drawer from './Drawer';
import UserMenu from './UserMenu';
import { MODULE_TABS } from '../constants';

export default function Header({
  isSidebarDrawerOpen,
  setIsSidebarDrawerOpen,
  searchQuery,
  setSearchQuery,
  isProfileDropdownOpen,
  setIsProfileDropdownOpen,
  isDarkMode,
  toggleDarkMode,
  openModal,
  activeModule,
  setActiveModule
}) {
  return (
    <header className="app-header">
      <div className="header-left">
        <button className="icon-btn" onClick={() => setIsSidebarDrawerOpen(true)}>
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
          open={isProfileDropdownOpen}
          onToggle={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
          isDarkMode={isDarkMode}
          onToggleDark={toggleDarkMode}
          onOpenModal={openModal}
        />
      </div>

      <Drawer
        open={isSidebarDrawerOpen}
        onClose={() => setIsSidebarDrawerOpen(false)}
        modules={MODULE_TABS}
        activeModule={activeModule}
        onModuleSelect={(module) => {
          setActiveModule(module);
          setIsSidebarDrawerOpen(false);
        }}
      />
    </header>
  );
}
