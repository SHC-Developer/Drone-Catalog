import React from 'react';
import { 
  CoverPage, 
  PagePurpose, 
  PageBusinessScope, 
  PageProcessOverview,
  PageRegistrationApplication,
  PagePostRegistration
} from './components/Pages';
import { PrinterIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline';

export default function App() {

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Main Preview Area */}
      <main className="overflow-auto bg-slate-200 flex flex-col items-center py-8 lg:p-12 print:p-0 print:bg-white print:overflow-visible print:block relative">
        
        {/* Mobile/Floating Header for Quick Action */}
        <div className="w-full max-w-[210mm] flex justify-end mb-4 print:hidden px-4 md:px-0">
          <button 
            onClick={handlePrint}
            className="bg-sky-700 text-white px-4 py-2 rounded-lg shadow-lg flex items-center hover:bg-sky-600 transition-colors text-sm"
          >
            <PrinterIcon className="w-4 h-4 mr-2" />
            빠른 인쇄
          </button>
        </div>

        {/* Wrapper to constrain width on screen, full width on print */}
        <div className="w-full max-w-[210mm] print:max-w-none space-y-8 print:space-y-0">
            
          {/* Page 1: Cover */}
          <div className="page-break w-full">
            <CoverPage />
          </div>

          {/* Page 2: Purpose */}
          <PagePurpose />

          {/* Page 3: Business Scope */}
          <PageBusinessScope />

          {/* Page 4: Process Overview */}
          <PageProcessOverview />

          {/* Page 5: Registration Application */}
          <PageRegistrationApplication />

          {/* Page 6: Post Registration */}
          <PagePostRegistration />

        </div>

        {/* Bottom PDF Button Area */}
        <div className="w-full max-w-[210mm] mt-12 mb-8 print:hidden px-4 md:px-0">
          <button 
            onClick={handlePrint}
            className="group w-full flex flex-col items-center justify-center py-6 bg-gradient-to-r from-sky-700 to-sky-900 text-white rounded-2xl shadow-xl hover:shadow-2xl hover:scale-[1.01] transition-all cursor-pointer border border-sky-600"
          >
            <div className="flex items-center space-x-3 mb-2">
              <ArrowDownTrayIcon className="w-8 h-8 text-white group-hover:animate-bounce" />
              <span className="text-2xl font-bold tracking-wider">PDF로 저장하기</span>
            </div>
            <p className="text-sky-200 text-sm font-medium bg-sky-900/50 px-3 py-1 rounded-full">
              클릭 후 인쇄 설정에서 "PDF로 저장"을 선택하세요
            </p>
          </button>
        </div>

      </main>

    </div>
  );
}

