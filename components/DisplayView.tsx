
import React, { useState, useEffect } from 'react';
import { storageService } from '../services/storageService';
import { Photo } from '../types';
import { QRCodeSVG } from 'qrcode.react';
import { motion, AnimatePresence } from 'framer-motion';

export const DisplayView: React.FC = () => {
  const [photos, setPhotos] = useState<Photo[]>(storageService.getPhotos());
  const [currentIndex, setCurrentIndex] = useState(0);

  // El URL se adapta automáticamente al dominio de Vercel
  const uploadUrl = `${window.location.origin}${window.location.pathname}#/upload`;

  useEffect(() => {
    const handleUpdate = () => {
      const updatedPhotos = storageService.getPhotos();
      setPhotos(updatedPhotos);
      if (updatedPhotos.length > 0) setCurrentIndex(0);
    };

    window.addEventListener('photostream_update' as any, handleUpdate);
    window.addEventListener('storage', handleUpdate);
    
    const interval = setInterval(() => {
      if (photos.length > 1) {
        setCurrentIndex((prev) => (prev + 1) % photos.length);
      }
    }, 12000); // 12 segundos por foto para dar tiempo a disfrutarla

    return () => {
      window.removeEventListener('photostream_update' as any, handleUpdate);
      window.removeEventListener('storage', handleUpdate);
      clearInterval(interval);
    };
  }, [photos.length]);

  return (
    <div className="h-full w-full flex flex-col md:flex-row bg-[#050505] overflow-hidden">
      {/* Sidebar Profesional */}
      <div className="md:w-1/4 p-10 flex flex-col justify-between border-r border-white/5 bg-black z-20">
        <div>
          <div className="flex items-center gap-2 mb-8">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-bold tracking-[0.3em] text-gray-400">EN VIVO</span>
          </div>
          
          <h2 className="text-5xl font-black mb-6 leading-[0.9] tracking-tighter">
            TU FOTO EN <br/><span className="text-blue-500 italic">PANTALLA</span>
          </h2>
          
          <p className="text-gray-400 text-sm mb-10 leading-relaxed border-l-2 border-blue-500 pl-4">
            Usa tu propia cámara para capturar el momento. Sin registros, sin esperas.
          </p>
          
          <div className="relative group mx-auto md:mx-0">
            <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-3xl blur-xl opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative p-6 bg-white rounded-2xl shadow-2xl flex justify-center">
              <QRCodeSVG value={uploadUrl} size={180} level="H" includeMargin={false} />
            </div>
            <div className="text-center mt-4 text-[10px] text-gray-600 font-bold tracking-widest uppercase">
              Escanea para comenzar
            </div>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="flex justify-between items-center mb-4">
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Feed Reciente</span>
            <span className="text-[10px] text-blue-500 font-bold">{photos.length} fotos</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {photos.slice(0, 6).map((p) => (
              <motion.img 
                layoutId={p.id}
                key={p.id} 
                src={p.url} 
                className="w-full aspect-square object-cover rounded-lg border border-white/10 grayscale hover:grayscale-0 transition-all duration-500" 
              />
            ))}
          </div>
        </div>
      </div>

      {/* Galería Principal */}
      <div className="flex-1 relative bg-[#020202] flex items-center justify-center p-12 overflow-hidden">
        <AnimatePresence mode="wait">
          {photos.length > 0 ? (
            <motion.div
              key={photos[currentIndex]?.id}
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.05, filter: 'blur(30px)' }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full h-full flex items-center justify-center"
            >
              <img 
                src={photos[currentIndex].url} 
                className="max-w-full max-h-full rounded-[2rem] shadow-[0_40px_100px_rgba(0,0,0,0.8)] border border-white/5 object-contain" 
                alt="Broadcast"
              />
              
              <div className="absolute bottom-10 left-10 overflow-hidden rounded-2xl">
                <motion.div 
                  initial={{ x: -100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="bg-black/40 backdrop-blur-2xl border border-white/10 p-6 pr-12"
                >
                  <p className="text-blue-400 text-[10px] font-bold tracking-widest mb-1 uppercase">Capturado por</p>
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    {photos[currentIndex].author || 'Invitado Especial'}
                  </h3>
                </motion.div>
              </div>
            </motion.div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 relative mb-10">
                <div className="absolute inset-0 border-2 border-blue-500/20 rounded-full animate-ping"></div>
                <div className="absolute inset-4 border-2 border-blue-500/40 rounded-full animate-pulse"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                   <svg className="w-12 h-12 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                   </svg>
                </div>
              </div>
              <h2 className="text-2xl font-medium text-gray-500 tracking-wide">Esperando la primera captura...</h2>
              <p className="text-gray-700 mt-2 text-sm">Escanea el QR de la izquierda para comenzar</p>
            </div>
          )}
        </AnimatePresence>

        {/* Branding Sutil Inferior */}
        <div className="absolute bottom-6 right-10 flex items-center gap-3 opacity-30 grayscale">
           <span className="text-[10px] font-bold tracking-widest text-gray-400">POWERED BY PHOTOSTREAM PRO</span>
           <div className="w-6 h-6 bg-white rounded-md"></div>
        </div>

        {/* Reset Secreto */}
        <button 
          onClick={() => { if(confirm('¿Deseas reiniciar la galería del evento?')) storageService.clearAll(); }}
          className="absolute bottom-2 right-2 w-8 h-8 opacity-0 hover:opacity-10 cursor-default"
        >
          R
        </button>
      </div>
    </div>
  );
};
