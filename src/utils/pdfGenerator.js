import { jsPDF } from 'jspdf';

export const generatePDF = (siteCode, logo, tickets) => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'cm',
    format: 'a4'
  });
  
  // Paramètres des tickets
  const rectWidth = 10.0;    // Largeur ticket
  const rectHeight = 9.5;    // Hauteur ticket
  const lineThickness = 0.2; // Épaisseur bordure
  const font_size = 34;      // Taille police principale
  const ref_font_size = 30;  // Taille police réduite pour la référence
  
  // Calcul hauteur de ligne
  const line_height = font_size * 1.2 * 0.0352778; 
  const ref_line_height = ref_font_size * 1.2 * 0.0352778;
  
  // Paramètres logo
  const LOGO_WIDTH = 2.5;
  const LOGO_HEIGHT = 1.2;
  const LOGO_POS_Y_OFFSET = 0.2; 
  
  // Extraction numéro FDT
  const code_parts = siteCode.split('-');
  const fdt_number = code_parts[code_parts.length - 1].padStart(2, '0');
  
  const ticket_positions = [
    [0.5, 0.2], [10.5, 0.2],   // Rangée 1
    [0.5, 10.0], [10.5, 10.0], // Rangée 2
    [0.5, 19.8], [10.5, 19.8]  // Rangée 3
  ];
  
  // Génération des tickets
  let ticket_counter = 0;
  
  tickets.forEach((ticket) => {
    // Nouvelle page après 6 tickets
    if (ticket_counter % 6 === 0 && ticket_counter > 0) {
      doc.addPage();
    }
    
    // Position actuelle
    const [x, y] = ticket_positions[ticket_counter % 6];
    
    // Extraction données ticket
    const { line: line_letter, tauron, branch, type, address, pbo = 8 } = ticket;
    const t = parseInt(tauron.toString().replace('T', ''));
    const b = parseInt(branch.toString().replace('B', ''));
    
    // Rectangle principal (fond blanc + bordure noire)
    doc.setDrawColor(0);
    doc.setFillColor(255, 255, 255);
    doc.setLineWidth(lineThickness);
    doc.rect(x, y, rectWidth, rectHeight, 'FD');
    
    // Logo
    try {
      const logoX = x + (rectWidth - LOGO_WIDTH) / 2;
      const logoY = y + LOGO_POS_Y_OFFSET;
      
      // Fond blanc pour logo
      doc.setFillColor(255, 255, 255);
      doc.rect(logoX, logoY, LOGO_WIDTH, LOGO_HEIGHT, 'F');
      
      // Insertion image logo
      if (logo) {
        doc.addImage(logo, 'PNG', logoX, logoY, LOGO_WIDTH, LOGO_HEIGHT);
      }
    } catch (e) {
      // Fallback si erreur logo
      doc.setFillColor(0, 0, 0);
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(14);
      doc.text('LOGO FTTH', x + rectWidth / 2, y + LOGO_POS_Y_OFFSET + LOGO_HEIGHT / 2, 
              { align: 'center', baseline: 'middle' });
    }
    
    // Position départ texte
    const text_start_y = y + LOGO_POS_Y_OFFSET + LOGO_HEIGHT + 0.4;
    
    // Configuration texte
    doc.setFillColor(0, 0, 0);
    doc.setFont('Helvetica', 'bold');
    
    // Code site (taille normale)
    doc.setFontSize(font_size);
    doc.text(siteCode, x + rectWidth / 2, text_start_y, 
            { align: 'center', baseline: 'top' });
    
    // Référence FDT-Ligne (taille normale)
    doc.text(`FDT${fdt_number}-LINE ${line_letter}`, 
            x + rectWidth / 2, text_start_y + line_height, 
            { align: 'center', baseline: 'top' });
    
    // Référence PBO-T-B avec taille réduite
    doc.setFontSize(ref_font_size);
    const pboRef = `PBO${pbo}`;
    const tauronRef = `T${t.toString().padStart(2, '0')}-B${b.toString().padStart(2, '0')}`;
    const fullRef = `${pboRef}-${tauronRef}`;
    
    doc.text(fullRef, x + rectWidth / 2, text_start_y + 2 * line_height, 
            { align: 'center', baseline: 'top' });
    
    // Type et adresse sur la même ligne avec un tiret
    if (type || address) {
      const infoLine = [type, address].filter(Boolean).join(' - ');
      const info_y = text_start_y + 3 * line_height;
      
      doc.setFontSize(ref_font_size * 0.8);
      
      // Découpage sur 2 lignes max si nécessaire
      const maxWidth = rectWidth - 1;
      const infoLines = doc.splitTextToSize(infoLine, maxWidth).slice(0, 2);
      
      // Affichage lignes d'information
      infoLines.forEach((line, j) => {
        doc.text(line, x + rectWidth / 2, info_y + j * (ref_line_height * 0.9), 
                { align: 'center', baseline: 'top' });
      });
    }
    
    ticket_counter++;
  });
  
  // Sauvegarde PDF
  const dateStr = new Date().toISOString().slice(0, 10);
  doc.save(`tickets_ftth_${siteCode}_${dateStr}.pdf`);
};