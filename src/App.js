import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ConfigurationForm from './components/ConfigurationForm';
import TicketTable from './components/TicketTable';
import ProgressBar from './components/ProgressBar';
import TicketPreview from './components/TicketPreview';
import Footer from './components/Footer';
import { generatePDF } from './utils/pdfGenerator';

function App() {
  const [siteCode, setSiteCode] = useState('CODE-SITE-01');
  const [numLines, setNumLines] = useState(2);
  const [foPerLine, setFoPerLine] = useState(['24', '24']); 
  const [tauronsPerLine, setTauronsPerLine] = useState([1, 1]);
  const [tickets, setTickets] = useState([]);
  const [generatedTickets, setGeneratedTickets] = useState([]);
  const [logo, setLogo] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const ticketTypes = ["", "RDC", "1F", "2F", "3F", "4F", "5F", "6F", "7F", "8F", "FCD"];
  
  const getTauronOptions = (fo) => {
    switch(fo) {
      case '24': return [1, 2];
      case '36': return [3, 1, 2];
      case '72': return [4, 5, 6, 1, 2, 3];
      default: return [1];
    }
  };

  useEffect(() => {
    const newTickets = [];
    
    for (let lineIdx = 0; lineIdx < numLines; lineIdx++) {
      const lineLetter = String.fromCharCode(65 + lineIdx);
      const numTaurons = tauronsPerLine[lineIdx] || 1;
      
      for (let tIdx = 1; tIdx <= numTaurons; tIdx++) {
        for (let bIdx = 1; bIdx <= 12; bIdx++) {
          newTickets.push({
            id: `${lineLetter}-${tIdx}-${bIdx}`,
            line: lineLetter,
            tauron: tIdx,
            branch: bIdx,
            pbo: 8,
            type: "",
            address: ""
          });
        }
      }
    }
    
    setTickets(newTickets);
  }, [numLines, foPerLine, tauronsPerLine]);
  
  const generateTickets = () => {
    const ticketsToGenerate = tickets.filter(ticket => ticket.type || ticket.address);
    
    if (ticketsToGenerate.length === 0) {
      alert("Aucun ticket à générer. Veuillez remplir au moins un type ou une adresse.");
      return;
    }
    
    setGeneratedTickets(ticketsToGenerate);
    setIsGenerating(true);
    setProgress(0);
    
    const total = ticketsToGenerate.length;
    let completed = 0;
    
    const interval = setInterval(() => {
      completed++;
      setProgress(Math.min(100, Math.round((completed / total) * 100)));
      
      if (completed >= total) {
        clearInterval(interval);
        setIsGenerating(false);
        
        generatePDF(siteCode, logo, ticketsToGenerate);
        
        alert(`Tickets générés avec succès: ${ticketsToGenerate.length} tickets`);
      }
    }, 50);
  };
  
  const clearPreview = () => {
    setGeneratedTickets([]);
  };

  return (
    <div className="container">
      <Header />
      
      <ConfigurationForm 
        siteCode={siteCode}
        setSiteCode={setSiteCode}
        numLines={numLines}
        setNumLines={setNumLines}
        foPerLine={foPerLine}
        setFoPerLine={setFoPerLine}
        tauronsPerLine={tauronsPerLine}
        setTauronsPerLine={setTauronsPerLine}
        logo={logo}
        setLogo={setLogo}
        getTauronOptions={getTauronOptions}
       
      />
      
      <TicketTable 
        tickets={tickets}
        setTickets={setTickets}
        ticketTypes={ticketTypes}
      />
      
      <div className="card">
        <div className="card-body">
          {isGenerating && <ProgressBar progress={progress} />}
          
          <button 
            className="btn btn-success" 
            onClick={generateTickets}
            style={{ marginTop: '20px' }}
            disabled={isGenerating}
          >
            {isGenerating ? 'Génération en cours...' : 'Générer les Tickets PDF'}
          </button>
        </div>
      </div>
      
      {generatedTickets.length > 0 && (
        <TicketPreview 
          generatedTickets={generatedTickets}
          siteCode={siteCode}
          logo={logo}
          onClear={clearPreview}
        />
      )}
      
      <Footer />
    </div>
  );
}

export default App;