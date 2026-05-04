import React from 'react';
import { X } from 'lucide-react';

export default function HeaderModals({ activeModal, setActiveModal }) {
  if (!activeModal) return null;

  return (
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
  );
}
