import React from 'react';

function ConfigurationForm({ 
  siteCode, 
  setSiteCode, 
  numLines, 
  setNumLines, 
  foPerLine,
  setFoPerLine,
  tauronsPerLine, 
  setTauronsPerLine,
  logo,
  setLogo,
  getTauronOptions
}) {
  const handleNumLinesChange = (e) => {
    const num = parseInt(e.target.value);
    setNumLines(num);
    
    if (num > foPerLine.length) {
      const newFos = [...foPerLine, ...Array(num - foPerLine.length).fill('24')];
      const newTaurons = [...tauronsPerLine, ...Array(num - tauronsPerLine.length).fill(1)];
      setFoPerLine(newFos);
      setTauronsPerLine(newTaurons);                                              
    } else {
      setFoPerLine(foPerLine.slice(0, num));
      setTauronsPerLine(tauronsPerLine.slice(0, num));
    }
  };
  
  const handleFoChange = (index, value) => {
    const newFos = [...foPerLine];
    newFos[index] = value;
    setFoPerLine(newFos);
    
    const newTaurons = [...tauronsPerLine];
    const options = getTauronOptions(value);
    newTaurons[index] = options[0];
    setTauronsPerLine(newTaurons);
  };
  
  const handleTauronsChange = (index, value) => {
    const num = parseInt(value);
    const newTaurons = [...tauronsPerLine];
    newTaurons[index] = num;
    setTauronsPerLine(newTaurons);
  };
  
  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setLogo(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const totalTaurons = tauronsPerLine.reduce((acc, val) => acc + val, 0);
  const totalTickets = totalTaurons * 12;
  
  return (
    <div className="card">
      <div className="card-header">Paramètres de Configuration</div>
      <div className="card-body">
        <div className="form-grid">
          <div className="form-group">
            <label>Code Site:</label>
            <input 
              type="text" 
              className="form-control" 
              value={siteCode}
              onChange={(e) => setSiteCode(e.target.value)}
              placeholder="XXXX-XXX-XX"
            />
          </div>
          
          <div className="form-group">
            <label>Nombre de Lignes:</label>
            <input 
              type="number" 
              className="form-control" 
              value={numLines}
              min="1"
              max="10"
              onChange={handleNumLinesChange}
            />
          </div>
          
          <div className="form-group">
            <label>Logo:</label>
            <input 
              type="file" 
              className="form-control" 
              accept="image/*"
              onChange={handleLogoUpload}
            />
          </div>
        </div>
        
        <div className="tauron-inputs">
          {Array.from({ length: numLines }).map((_, index) => {
            const foValue = foPerLine[index] || '24';
            const tauronOptions = getTauronOptions(foValue);
            
            return (
              <div key={index} className="tauron-input">
                <label>Ligne {String.fromCharCode(65 + index)}:</label>
                
                <div className="form-group">
                  <label>FO:</label>
                  <select 
                    className="form-control"
                    value={foValue}
                    onChange={(e) => handleFoChange(index, e.target.value)}
                  >
                    <option value="24">FO 24</option>
                    <option value="36">FO 36</option>
                    <option value="72">FO 72</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Taurons:</label>
                  <select 
                    className="form-control"
                    value={tauronsPerLine[index] || 1}
                    onChange={(e) => handleTauronsChange(index, e.target.value)}
                  >
                    {tauronOptions.map((option, idx) => (
                      <option key={idx} value={option}>
                        {`T${option}`}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="summary">
          Lignes Totales: {numLines} | Taurons Totaux: {totalTaurons} | Tickets Totaux: {totalTickets}
        </div>
      </div>
    </div>
  );
}

export default ConfigurationForm;