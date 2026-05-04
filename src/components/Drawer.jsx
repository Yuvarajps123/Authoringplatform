import React from 'react';
import { X } from 'lucide-react';

export default function Drawer({ open, onClose, modules, activeModule, onModuleSelect }) {
  return (
    <>
      {/* Drawer Overlay */}
      {open && <div className="drawer-overlay" onClick={onClose}></div>}
      
      {/* Drawer Content */}
      <div className={`drawer-content ${open ? 'open' : ''}`}>
        <div className="drawer-header">
          <h2 style={{ fontSize: '18px', margin: 0 }}>Modules</h2>
          <button className="icon-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        
        {modules.map((module) => {
          const isActive = activeModule === module;
          return (
            <div 
              key={module}
              className="drawer-item" 
              style={isActive ? { background: 'rgba(217, 48, 37, 0.05)', color: '#d93025', fontWeight: 500 } : {}}
              onClick={() => onModuleSelect(module)}
            >
              {module}
            </div>
          );
        })}
      </div>
    </>
  );
}
