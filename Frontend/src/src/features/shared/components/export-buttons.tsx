'use client';

import { Button } from '@/src/components/ui/form-elements/button';
import { DownloadIcon, CopyIcon } from '@radix-ui/react-icons';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { toast } from 'sonner';

interface ExportColumn<T> {
  accessorKey: keyof T;
  header: string;
  format?: (_value: unknown) => string;
}

interface ExportButtonsProps<T> {
  data: T[];
  filteredData?: T[]; // Nouvelle prop pour les données filtrées
  filename: string;
  columns: ExportColumn<T>[];
  title?: string;
  description?: string;
  className?: string;
}

export function ExportButtons<T extends Record<string, unknown>>({
  data,
  filteredData, // Accepte les données filtrées
  filename,
  columns,
  title = 'Exportation des données',
  description = '',
  className = '',
}: ExportButtonsProps<T>) {
  // Utilise les données filtrées si disponibles, sinon les données complètes
  const dataToExport = filteredData || data;

  // Fonction pour formater les valeurs avec gestion des valeurs nulles
  const getFormattedValue = (item: T, column: ExportColumn<T>): string => {
    try {
      const value = item[column.accessorKey];
      
      // Gestion des valeurs nulles ou non définies
      if (value === undefined || value === null || value === '') {
        return '(Non renseigné)';
      }
      
      // Application du formatage personnalisé si spécifié
      if (column.format) {
        return column.format(value);
      }
      
      return String(value);
    } catch {
      return '(Non renseigné)';
    }
  };

  // Génération PDF 
  const exportToPDF = () => {
    try {
      const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'mm'
      });

      // En-tête avec titre et description
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(18);
      doc.setTextColor(40, 40, 40);
      doc.text(title, 14, 15);
      
      if (description) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        doc.setTextColor(100, 100, 100);
        doc.text(description, 14, 22);
      }

      // Préparation des données
      const headers = columns.map(col => col.header);
      const rows = dataToExport.map(item => 
        columns.map(col => getFormattedValue(item, col))
      );

      autoTable(doc, {
        startY: description ? 25 : 20,
        head: [headers],
        body: rows,
        headStyles: {
          fillColor: [51, 102, 153],
          textColor: 255,
          fontStyle: 'bold',
          fontSize: 10,
        },
        bodyStyles: {
          fontSize: 9,
          cellPadding: 3,
          overflow: 'linebreak',
        },
        alternateRowStyles: {
          fillColor: [240, 240, 240],
        },
        margin: { left: 14, right: 14 },
        styles: {
          halign: 'left',
          valign: 'middle'
        },
        columnStyles: {
          0: { cellWidth: 'auto' },
        },
        didDrawCell: (data) => {
          if (data.cell.raw === '(Non renseigné)') {
            doc.setTextColor(150, 150, 150);
          }
        },
        willDrawCell: (data) => {
          if (data.cell.raw === '(Non renseigné)') {
            doc.setTextColor(0, 0, 0);
          }
        }
      });

      // Pied de page avec nombre d'éléments exportés
      const dateStr = new Date().toLocaleDateString();
      const pageCount = doc.getNumberOfPages();
      
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(150);
        doc.text(
          `Page ${i}/${pageCount} - ${filename} - ${dataToExport.length} éléments - ${dateStr}`,
          doc.internal.pageSize.getWidth() - 14,
          doc.internal.pageSize.getHeight() - 10,
          { align: 'right' }
        );
      }

      doc.save(`${filename}.pdf`);
    } catch (error) {
      console.error('PDF export error:', error);
      toast.error('Erreur lors de la génération du PDF');
    }
  };

  // Génération Excel 
  const exportToExcel = () => {
    try {
      const workbook = XLSX.utils.book_new();

      // Données principales
      const excelData = dataToExport.map(item => {
        const row: Record<string, unknown> = {};
        columns.forEach(col => {
          row[col.header] = getFormattedValue(item, col);
        });
        return row;
      });

      const worksheet = XLSX.utils.json_to_sheet(excelData);

      // Métadonnées
      const metadata = [
        ['Titre', title],
        ['Description', description],
        ['Nombre d\'enregistrements', dataToExport.length],
        ['Filtre appliqué', filteredData ? 'Oui' : 'Non'],
        ['Date d\'export', new Date().toLocaleString()],
        ['Fichier', filename]
      ];
      const infoSheet = XLSX.utils.aoa_to_sheet(metadata);

      // Ajout des onglets
      XLSX.utils.book_append_sheet(workbook, infoSheet, 'Informations');
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Données');

      XLSX.writeFile(workbook, `${filename}.xlsx`);
    } catch (error) {
      console.error('Excel export error:', error);
      toast.error('Erreur lors de la génération du Excel');
    }
  };

  // Préparation des données pour le presse-papier
  const prepareClipboardData = (): string => {
    const header = `${title}\n${description ? description + '\n\n' : ''}`;
    const headersRow = columns.map(col => col.header).join('\t');
    const dataRows = dataToExport.map(item => 
      columns.map(col => getFormattedValue(item, col)).join('\t')
    ).join('\n');
    
    return `${header}${headersRow}\n${dataRows}\n\nExporté le ${new Date().toLocaleString()} (${dataToExport.length} éléments${filteredData ? ' filtrés' : ''})`;
  };

  return (
    <div className={`flex gap-2 ${className}`}>
      <Button 
        variant="outline" 
        size="sm" 
        onClick={exportToPDF}
        title="Exporter en PDF"
      >
        <DownloadIcon className="mr-2 h-4 w-4" />
        PDF
      </Button>
      
      <Button 
        variant="outline" 
        size="sm" 
        onClick={exportToExcel}
        title="Exporter en Excel"
      >
        <DownloadIcon className="mr-2 h-4 w-4" />
        Excel
      </Button>
      
      <CopyToClipboard 
        text={prepareClipboardData()} 
        onCopy={() => toast.success('Données copiées dans le presse-papier')}
      >
        <Button 
          variant="outline" 
          size="sm"
          title="Copier les données"
        >
          <CopyIcon className="mr-2 h-4 w-4" />
          Copier
        </Button>
      </CopyToClipboard>
    </div>
  );
}




