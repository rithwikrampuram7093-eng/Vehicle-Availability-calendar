import React from 'react';
import { Download, FileCode } from 'lucide-react';
import { Vehicle, Booking } from '../types';
import { generateStandaloneHtml } from '../utils/exportTemplate';

interface ExportHtmlButtonProps {
  vehicles: Vehicle[];
  bookings: Booking[];
}

export function ExportHtmlButton({ vehicles, bookings }: ExportHtmlButtonProps) {
  function handleExport() {
    const htmlString = generateStandaloneHtml(vehicles, bookings);
    const blob = new Blob([htmlString], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    
    // Create temporary link element
    const link = document.createElement('a');
    link.href = url;
    link.download = 'vehicle_scheduler_offline.html';
    document.body.appendChild(link);
    link.click();
    
    // Cleanup reference
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return (
    <div id="export_panel_box" className="bg-indigo-900 text-white p-6 rounded-2xl shadow-md space-y-4">
      <div className="flex items-start gap-3">
        <span className="p-2.5 bg-indigo-800 text-indigo-200 rounded-xl">
          <FileCode className="w-5 h-5" />
        </span>
        <div>
          <h3 className="text-sm font-bold tracking-tight">Export Academic Handout</h3>
          <p className="text-xs text-indigo-200/90 mt-0.5 leading-relaxed">
            Generate and download a self-contained, offline HTML/CSS/JS file. Ideal for student project submissions, offline demonstrations, or local sandbox tests.
          </p>
        </div>
      </div>

      <div className="pt-1.5 flex flex-wrap gap-2">
        <button
          onClick={handleExport}
          className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-white hover:bg-slate-50 text-indigo-900 rounded-xl font-bold text-xs shadow transition active:scale-[0.98] cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          Download Standalone HTML
        </button>
      </div>
    </div>
  );
}
