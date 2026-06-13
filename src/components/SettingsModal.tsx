// SettingsModal.tsx
import React from 'react';

interface SettingsModalProps {
  showErrors: boolean;
  onToggleErrors: (val: boolean) => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  showErrors,
  onToggleErrors,
  onClose,
}) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
          <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 800 }}>
            ⚙️ Settings
          </h2>
          <button
            id="settings-close-btn"
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              padding: '4px',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Show Errors toggle */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px',
            background: 'var(--bg-secondary)',
            borderRadius: '12px',
            border: '1.5px solid var(--border-cell)',
          }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: '15px', marginBottom: '3px' }}>
                Highlight Errors
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>
                Show conflicting numbers in red
              </div>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={showErrors}
                onChange={(e) => onToggleErrors(e.target.checked)}
                id="settings-errors-toggle"
              />
              <span className="toggle-slider" />
            </label>
          </div>

          {/* Info sections */}
          <div style={{
            padding: '16px',
            background: 'var(--bg-secondary)',
            borderRadius: '12px',
            border: '1.5px solid var(--border-cell)',
          }}>
            <div style={{ fontWeight: 700, fontSize: '14px', marginBottom: '8px' }}>Keyboard Shortcuts</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {[
                ['1 – 9', 'Enter a number'],
                ['Backspace / Delete', 'Erase cell'],
                ['Arrow Keys', 'Move selection'],
              ].map(([key, desc]) => (
                <div key={key} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span style={{
                    fontFamily: 'monospace',
                    background: 'var(--bg-primary)',
                    padding: '2px 8px',
                    borderRadius: '4px',
                    border: '1px solid var(--border-cell)',
                    color: 'var(--accent)',
                    fontWeight: 600,
                  }}>
                    {key}
                  </span>
                  <span style={{ color: 'var(--text-secondary)', alignSelf: 'center' }}>{desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <button
          id="settings-ok-btn"
          onClick={onClose}
          style={{
            marginTop: '20px',
            width: '100%',
            padding: '12px',
            borderRadius: '12px',
            background: 'var(--accent)',
            color: 'white',
            border: 'none',
            fontWeight: 700,
            fontSize: '15px',
            cursor: 'pointer',
          }}
        >
          Done
        </button>
      </div>
    </div>
  );
};
