import React from 'react';
import './Error.css';

function Error({ message }) {
  return (
    <div className="error-container">
      <div className="error">
        <div className="error-content">
          <div className="error-icon">⚠️</div>
          <p className="error-message">{message}</p>
          <small className="error-hint">💡 Dica: Verifique a ortografia e tente novamente</small>
        </div>
      </div>
    </div>
  );
}

export default Error;
