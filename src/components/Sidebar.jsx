import React, { useState } from 'react';
import { Plus, ChevronsLeft, MoreVertical } from 'lucide-react';
import { useStore } from '../store';
import Tree from './Tree';

export default function Sidebar() {
  const tree = useStore(state => state.tree);
  const addNode = useStore(state => state.addNode);
  const searchQuery = useStore(state => state.searchQuery);
  const setSearchQuery = useStore(state => state.setSearchQuery);
  const [activeTab, setActiveTab] = useState('All');
  const [menuOpen, setMenuOpen] = useState(false);

  const handleAddRootContainer = () => {
    const id = `root-${Date.now()}`;
    addNode(null, {
      id,
      type: 'container',
      name: `New Collection`,
      children: []
    });
    setSearchQuery('');
  };

  const filterTree = (nodes, query) => {
    if (!query) return nodes;
    const lowerQuery = query.toLowerCase();
    
    return nodes.map(node => {
      // If node matches directly, include it
      if (node.name.toLowerCase().includes(lowerQuery)) {
        return node;
      }
      // If node is a container, check if any children match
      if (node.children) {
        const filteredChildren = filterTree(node.children, query);
        if (filteredChildren.length > 0) {
          return { ...node, children: filteredChildren };
        }
      }
      return null;
    }).filter(Boolean);
  };

  const displayedTree = filterTree(tree, searchQuery);

  return (
    <div className="sidebar">
      <div className="sidebar-tabs">
        {['All', 'Board', 'Graph', 'Recent'].map(tab => (
          <div 
            key={tab}
            className={`sidebar-tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </div>
        ))}
        <div className="sidebar-tab" style={{marginLeft: 'auto', position: 'relative'}}>
          <div onClick={() => setMenuOpen(!menuOpen)} style={{display: 'flex', alignItems: 'center', height: '100%'}}>
            <MoreVertical size={16} />
          </div>
          {menuOpen && (
            <div className="dropdown-menu" style={{ right: 0, top: '100%', width: '180px' }}>
              <div className="dropdown-item" onClick={() => setMenuOpen(false)}>Sort by Name</div>
              <div className="dropdown-item" onClick={() => setMenuOpen(false)}>Sort by Date</div>
              <div style={{ borderTop: '1px solid var(--border-color)', margin: '4px 0' }}></div>
              <div className="dropdown-item" onClick={() => setMenuOpen(false)}>Import Structure</div>
              <div className="dropdown-item" onClick={() => setMenuOpen(false)}>Export as JSON</div>
            </div>
          )}
        </div>
      </div>
      
      {activeTab === 'All' ? (
        <>
          <div className="sidebar-controls">
            <span>DFLN</span>
            <div className="actions">
              <button className="icon-btn" onClick={handleAddRootContainer} title="Add Container">
                <Plus size={16} />
              </button>
              <button className="icon-btn" title="Collapse All">
                <ChevronsLeft size={16} />
              </button>
            </div>
          </div>
          
          <div className="tree-container">
            {displayedTree.length > 0 ? (
              displayedTree.map(node => (
                <Tree key={node.id} node={node} level={0} />
              ))
            ) : (
              <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '13px' }}>
                No items match your search.
              </div>
            )}
          </div>
        </>
      ) : (
        <div style={{ padding: '40px 24px', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center' }}>
          <div style={{ fontSize: '32px' }}>🏗️</div>
          <h3 style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '16px' }}>{activeTab} View</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.5 }}>This view is a placeholder per the assignment requirements.</p>
          <button 
            style={{ marginTop: '16px', padding: '6px 12px', background: 'transparent', color: '#d93025', border: '1px solid #d93025', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: 500 }}
            onClick={() => setActiveTab('All')}
          >
            Go Back
          </button>
        </div>
      )}
    </div>
  );
}
