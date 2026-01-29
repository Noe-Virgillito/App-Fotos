
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  title: string;
}

export const Layout: React.FC<LayoutProps> = ({ children, title }) => {
  return (
    <div className="min-h-screen w-full bg-[#0a0a0a] text-white flex flex-col">
      <header className="p-6 flex justify-between items-center border-b border-white/10 bg-black/40 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-xl">
            P
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">PhotoStream</h1>
            <p className="text-xs text-gray-400 uppercase tracking-widest">{title}</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-4 text-sm font-medium text-gray-400">
          <span>SISTEMA ACTIVO</span>
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        </div>
      </header>
      <main className="flex-1 relative overflow-hidden">
        {children}
      </main>
    </div>
  );
};
