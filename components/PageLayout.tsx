import React from 'react';

interface PageLayoutProps {
  children: React.ReactNode;
  pageNumber?: number;
  showFooter?: boolean;
}

const PageLayout: React.FC<PageLayoutProps> = ({ children, pageNumber, showFooter = true }) => {
  return (
    <div className="bg-white shadow-xl print:shadow-none aspect-a4 relative flex flex-col overflow-hidden text-gray-800 page-break w-full mx-auto mb-8 print:mb-0 print:m-0">

      {/* Main Content Area */}
      <div className="flex-grow px-10 pt-10 pb-16">
        {children}
      </div>

      {/* Footer */}
      {showFooter && (
        <div className="absolute bottom-0 left-0 right-0 px-10 pb-5">
          <div className="border-t border-gray-300 pt-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-sky-500 to-sky-700 flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                  </svg>
                </div>
                <span className="text-xs text-gray-500">초경량비행장치사용사업 등록 안내서</span>
              </div>
              {pageNumber !== undefined && (
                <span className="text-sm font-medium text-gray-600">- {pageNumber} -</span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PageLayout;

