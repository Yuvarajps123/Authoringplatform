import React, { useState, useEffect } from 'react';
import { useStore } from '../store';
import Header from './Header';
import HeaderModals from './HeaderModals';

export default function HeaderContainer() {
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isSidebarDrawerOpen, setIsSidebarDrawerOpen] = useState(false);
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
    setIsProfileDropdownOpen(false);
    setActiveModal(type);
  };

  return (
    <>
      <Header 
        isSidebarDrawerOpen={isSidebarDrawerOpen}
        setIsSidebarDrawerOpen={setIsSidebarDrawerOpen}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        isProfileDropdownOpen={isProfileDropdownOpen}
        setIsProfileDropdownOpen={setIsProfileDropdownOpen}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        openModal={openModal}
        activeModule={activeModule}
        setActiveModule={setActiveModule}
      />
      {activeModal && (
        <HeaderModals 
          activeModal={activeModal} 
          setActiveModal={setActiveModal} 
        />
      )}
    </>
  );
}
