import React from 'react';

function TicketPreview({ generatedTickets, siteCode, logo, onClear }) {
  return (
    <div className="card">
      <div className="card-header">Aperçu des Tickets</div>
      <div className="card-body">
        <div className="ticket-preview">
          {generatedTickets.slice(0, 4).map((ticket, index) => (
            <div key={index} className="ticket">
              <div className="ticket-header">
                {logo && <img src={logo} alt="Logo" className="ticket-logo" />}
                <div>{siteCode}</div>
              </div>
              <div className="ticket-content">
                <div className="ticket-line">FDT{siteCode.split('-').pop()}-LIGNE {ticket.line}</div>
                <div className="ticket-ref">
                  T{ticket.tauron.toString().padStart(2, '0')}-
                  B{ticket.branch.toString().padStart(2, '0')}
                  {ticket.type && `-${ticket.type}`}
                </div>
                {ticket.address && (
                  <div className="ticket-address">{ticket.address}</div>
                )}
              </div>
            </div>
          ))}
        </div>
        
        <div className="action-buttons">
          <button className="btn" onClick={() => window.print()}>
            Imprimer les Tickets
          </button>
          <button className="btn btn-danger" onClick={onClear}>
            Effacer l'Aperçu
          </button>
        </div>
      </div>
    </div>
  );
}

export default TicketPreview;