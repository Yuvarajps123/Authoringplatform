import React from 'react';
import Header from './components/HeaderContainer';
import Sidebar from './components/Sidebar';
import Editor from './components/EditorContainer';
import { useStore } from './store';
import './App.css';

function App() {
  const activeModule = useStore(state => state.activeModule);

  return (
    <div className="app-container">
      <Header />
      {activeModule === 'Authoring' ? (
        <div className="main-content">
          <Sidebar />
          <Editor />
        </div>
      ) : (
        <div className="main-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-secondary)', width: '100%', gap: '16px' }}>
          <div style={{ fontSize: '48px' }}>🚧</div>
          <h1 style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '32px' }}>{activeModule} Module</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>This module is currently under construction.</p>
          <button 
            style={{ marginTop: '24px', padding: '10px 20px', background: '#d93025', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 500 }}
            onClick={() => useStore.getState().setActiveModule('Authoring')}
          >
            Return to Authoring
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
