import React, { useState, useEffect } from 'react';
import { useStore } from '../store';
import Header from './Header';
import HeaderModals from './HeaderModals';

export default function HeaderContainer() {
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
    <>
      <Header 
        drawerOpen={drawerOpen}
        setDrawerOpen={setDrawerOpen}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        dropdownOpen={dropdownOpen}
        setDropdownOpen={setDropdownOpen}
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
