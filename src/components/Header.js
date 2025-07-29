import React from 'react';

function Header() {
  return (
    <header style={{
      background: 'linear-gradient(135deg, #1a73e8, #0d47a1)',
      color: 'white',
      padding: '25px 0',
      textAlign: 'center',
      borderRadius: '10px 10px 0 0',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
      marginBottom: '30px'
    }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '10px', fontWeight: '700' }}>Générateur d'Étiquettes FTTH</h1>
      <p style={{ fontSize: '1.2rem', opacity: '0.9', maxWidth: '800px', margin: '0 auto' }}>
        Créez des tickets d'étiquettes pour votre infrastructure fibre optique
      </p>
    </header>
  );
}

export default Header;