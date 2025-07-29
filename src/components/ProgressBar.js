import React from 'react';

function ProgressBar({ progress }) {
  return (
    <div className="progress-container">
      <div className="progress-bar">
        <div 
          className="progress" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <div style={{ textAlign: 'center', marginTop: '10px' }}>
        Génération en cours: {progress}%
      </div>
    </div>
  );
}

export default ProgressBar;