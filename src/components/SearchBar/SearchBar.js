import React, { useState, useRef } from 'react';
import './SearchBar.css';

function SearchBar({ onSearch }) {
  const [cityInput, setCityInput] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validar input vazio
    if (!cityInput.trim()) {
      setErrorMessage('Digite o nome de uma cidade para buscar');
      inputRef.current?.focus();
      return;
    }

    // Validar comprimento mínimo
    if (cityInput.trim().length < 2) {
      setErrorMessage('Digite pelo menos 2 caracteres');
      inputRef.current?.focus();
      return;
    }

    // Limpar mensagem de erro
    setErrorMessage('');
    
    // Enviar busca
    onSearch(cityInput);
    setCityInput('');
  };

  const handleInputChange = (e) => {
    setCityInput(e.target.value);
    // Limpar mensagem de erro ao usuário começar a digitar
    if (errorMessage) {
      setErrorMessage('');
    }
  };

  return (
    <div className="search-container">
      <form className="search-bar" onSubmit={handleSubmit}>
        <div className="search-input-wrapper">
          <input
            ref={inputRef}
            type="text"
            placeholder="Digite o nome da cidade..."
            value={cityInput}
            onChange={handleInputChange}
            className={`search-input ${errorMessage ? 'search-input-error' : ''}`}
            onFocus={() => setErrorMessage('')}
          />
          <button type="submit" className="search-button">
            🔍 Buscar
          </button>
        </div>

        {errorMessage && (
          <div className="error-message-below">
            ⚠️ {errorMessage}
          </div>
        )}
      </form>
    </div>
  );
}

export default SearchBar;
