
import React, { useState, useEffect } from 'react';
import { storageService } from '../services/storageService';
import { Photo } from '../types';
import { QRCodeSVG } from 'qrcode.react';
import { motion, AnimatePresence } from 'framer-motion';

export const DisplayView: React.FC = () => {
  const [photos, setPhotos] = useState<Photo[]>(storageService.getPhotos());
  const [currentIndex, setCurrentIndex] = useState(0);

  // Generación dinámica del URL para el QR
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
    }, 10000);

    return () => {
      window.removeEventListener('photostream_update' as any, handleUpdate);
      window.removeEventListener('storage', handleUpdate);
      clearInterval(interval);
    };
  }, [photos.length]);

  return (
    <div className="h-full w-full flex flex-col md:flex-row bg-[#050505] overflow-hidden">
      {/* Sidebar con QR */}
      <div className="md:w-1/4 p-8 flex flex-col justify-between border-r border-white/5 bg-black z-20">
        <div>
          <div className="inline-block px-3 py-1 bg-blue-600/20 text-blue-400 rounded-full text-[10px] font-bold tracking-[0.2em] mb-4">
            LIVE BROADCAST SYSTEM
          </div>
          <h2 className="text-4xl font-black mb-4 leading-none tracking-tight">
            COMPARTE <br/><span className="text-blue-500">TU FOTO</span>
          </h2>
          <p className="text-gray-500 text-sm mb-8 leading-relaxed">
            Escanea el código con tu móvil y sube una foto. Aparecerá en pantalla en menos de 2 segundos.
          </p>
          
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative p-4 bg-white rounded-xl shadow-2xl">
              <QRCodeSVG value={uploadUrl} size={window.innerWidth < 768 ? 150 : 220} level="H" includeMargin={true} />
            </div>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="text-[10px] text-gray-600 font-bold uppercase tracking-widest mb-4">Recién llegadas</div>
          <div className="grid grid-cols-3 gap-2">
            {photos.slice(0, 6).map((p) => (
              <motion.img 
                layoutId={p.id}
                key={p.id} 
                src={p.url} 
                className="w-full aspect-square object-cover rounded-md border border-white/5 opacity-50" 
              />
            ))}
          </div>
        </div>
      </div>

      {/* Main Display Area */}
      <div className="flex-1 relative bg-black flex items-center justify-center p-8 overflow-hidden">
        <AnimatePresence mode="wait">
          {photos.length > 0 ? (
            <motion.div
              key={photos[currentIndex]?.id}
              initial={{ opacity: 0, scale: 1.1, filter: 'blur(20px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.9, filter: 'blur(20px)' }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full h-full flex items-center justify-center"
            >
              <img 
                src={photos[currentIndex].url} 
                className="max-w-full max-h-full rounded-2xl shadow-[0_0_100px_rgba(59,130,246,0.15)] object-contain" 
                alt="Broadcast content"
              />
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-8 left-8 right-8 p-8 bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center font-bold text-xl">
                    {photos[currentIndex].author?.charAt(0).toUpperCase() || 'I'}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{photos[currentIndex].author || 'Invitado Anónimo'}</h3>
                    <p className="text-blue-400 text-sm font-medium">Publicado ahora mismo</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ) : (
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-8">
                <div className="w-24 h-24 border-2 border-blue-500/20 rounded-full flex items-center justify-center animate-pulse">
                  <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
              </div>
              <h2 className="text-3xl font-light text-gray-400">Inicia el flujo enviando la primera foto</h2>
            </div>
          )}
        </AnimatePresence>

        {/* Botón Secreto de Administración (Invisible, esquina inferior derecha) */}
        <button 
          onClick={() => { if(confirm('¿Reiniciar todas las fotos?')) storageService.clearAll(); }}
          className="absolute bottom-2 right-2 w-10 h-10 opacity-0 hover:opacity-10 transition-opacity bg-white/10 rounded-full z-50 text-[8px]"
        >
          RESET
        </button>
      </div>
    </div>
  );
};
