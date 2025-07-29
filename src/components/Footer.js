import React from 'react';

function Footer() {
  return (
    <div className="footer">
      <p>Générateur de Tickets FTTH &copy; {new Date().getFullYear()} - Tous droits réservés</p>
    </div>
  );
}

export default Footer;