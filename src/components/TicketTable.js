import React from 'react';

function TicketTable({ tickets, setTickets, ticketTypes }) {
  const handleTypeChange = (id, value) => {
    setTickets(tickets.map(ticket => 
      ticket.id === id ? { ...ticket, type: value } : ticket
    ));
  };
  
  const handleAddressChange = (id, value) => {
    setTickets(tickets.map(ticket => 
      ticket.id === id ? { ...ticket, address: value } : ticket
    ));
  };
  
  const handlePboChange = (id, value) => {
    setTickets(tickets.map(ticket => 
      ticket.id === id ? { ...ticket, pbo: parseInt(value) } : ticket
    ));
  };
  return (
    <div className="card">
      <div className="card-header">Configuration des Tickets</div>
      <div className="card-body">
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Ligne</th>
                <th>Tauron</th>
                <th>Brin</th>
                <th>PBO</th> 
                <th>Type</th>
                <th>Adresse</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((ticket) => (
                <tr key={ticket.id}>
                  <td>L{ticket.line}</td>
                  <td>T{ticket.tauron.toString().padStart(2, '0')}</td>
                  <td>B{ticket.branch.toString().padStart(2, '0')}</td>
                  <td>
                    <select 
                     className="form-control"
                     value={ticket.pbo || 8}
                     onChange={(e) => handlePboChange(ticket.id, e.target.value)}>
                      <option value={8}>8</option>
                      <option value={16}>16</option>
                    </select>
                  </td>
                  <td>
                    <select 
                      className="form-control"
                      value={ticket.type}
                      onChange={(e) => handleTypeChange(ticket.id, e.target.value)}
                    >
                      {ticketTypes.map((type, idx) => (
                        <option key={idx} value={type}>{type || "-"}</option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={ticket.address}
                      onChange={(e) => handleAddressChange(ticket.id, e.target.value)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default TicketTable;