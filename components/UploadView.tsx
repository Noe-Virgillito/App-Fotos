
import React, { useState, useRef } from 'react';
import { storageService } from '../services/storageService';
import { Photo } from '../types';
import { motion } from 'framer-motion';

export const UploadView: React.FC = () => {
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    
    // Convert to base64 for storage simulation
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      
      const newPhoto: Photo = {
        id: Math.random().toString(36).substr(2, 9),
        url: base64String,
        timestamp: Date.now(),
        author: nameRef.current?.value || 'Invitado'
      };

      // Professional delay simulation
      setTimeout(() => {
        storageService.savePhoto(newPhoto);
        setUploading(false);
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      }, 1500);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen flex flex-col p-6 bg-[#0a0a0a]">
      <div className="flex-1 flex flex-col items-center justify-center max-w-md mx-auto w-full">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-2">Compartir Foto</h2>
          <p className="text-gray-400">Tu foto aparecerá instantáneamente en la pantalla principal.</p>
        </div>

        <div className="w-full space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Tu Nombre (Opcional)</label>
            <input 
              ref={nameRef}
              type="text" 
              placeholder="Ej. Juan Pérez"
              className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>

          <input 
            type="file" 
            accept="image/*" 
            capture="environment"
            className="hidden" 
            ref={fileInputRef}
            onChange={handleUpload}
          />

          {!success ? (
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className={`w-full py-6 rounded-2xl flex flex-col items-center justify-center gap-3 transition-all active:scale-95 ${
                uploading ? 'bg-gray-800' : 'bg-gradient-to-br from-blue-600 to-purple-700 shadow-xl shadow-blue-600/20'
              }`}
            >
              {uploading ? (
                <>
                  <div className="w-8 h-8 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span className="font-bold">SUBIENDO AL SISTEMA...</span>
                </>
              ) : (
                <>
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-xl font-bold">TOMAR O SUBIR FOTO</span>
                </>
              )}
            </button>
          ) : (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-full py-12 rounded-2xl bg-green-500/10 border border-green-500/50 flex flex-col items-center justify-center gap-2 text-green-500"
            >
              <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="font-bold text-xl uppercase tracking-widest">¡Foto Enviada!</span>
            </motion.div>
          )}
        </div>
      </div>
      
      <footer className="py-8 text-center text-gray-600 text-xs">
        PLATAFORMA PROFESIONAL • POWERED BY PHOTOSTREAM
      </footer>
    </div>
  );
};
