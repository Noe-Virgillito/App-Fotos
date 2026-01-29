
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { DisplayView } from './components/DisplayView';
import { UploadView } from './components/UploadView';

const MentorIntro: React.FC<{ onDismiss: () => void }> = ({ onDismiss }) => {
  return (
    <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-6 overflow-y-auto">
      <div className="max-w-2xl w-full bg-[#111] rounded-3xl p-8 border border-white/10 shadow-2xl">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-2xl">👨‍💻</div>
          <div>
            <h2 className="text-2xl font-bold">Consejos de tu Mentor Senior</h2>
            <p className="text-blue-400">Arquitectura de Sistemas Tiempo Real</p>
          </div>
        </div>
        
        <div className="space-y-6 text-gray-300 leading-relaxed">
          <p>
            ¡Hola! Como tu mentor, he diseñado esta solución siguiendo principios de <strong>Sistemas Profesionales de Misión Crítica</strong>:
          </p>
          
          <ul className="space-y-4">
            <li className="flex gap-3">
              <span className="text-green-500 font-bold">01.</span>
              <span><strong>Sincronización sin F5:</strong> He implementado un sistema de "Local Vault" que usa eventos de almacenamiento del navegador. Cuando una foto llega al "Drive" (nuestro storage), el visor principal reacciona instantáneamente sin recargar la página.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-green-500 font-bold">02.</span>
              <span><strong>White Label:</strong> No verás logos de Google ni interfaces de terceros. Todo el branding es 100% tuyo, personalizable vía Tailwind CSS.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-green-500 font-bold">03.</span>
              <span><strong>Arquitectura Mobile-First:</strong> El escaneo del QR lleva a una interfaz ligera optimizada para cámaras móviles de baja latencia.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-green-500 font-bold">04.</span>
              <span><strong>Drive Real:</strong> En este prototipo usamos `localStorage`. En producción, conectarías el `storageService.ts` a la API de Google Drive o Supabase con una simple función `fetch`.</span>
            </li>
          </ul>

          <div className="p-4 bg-white/5 rounded-xl border border-white/5">
            <p className="text-xs text-gray-400 italic">
              "Un buen ingeniero no solo hace que funcione, hace que parezca magia."
            </p>
          </div>
        </div>

        <button 
          onClick={onDismiss}
          className="mt-8 w-full bg-blue-600 hover:bg-blue-500 py-4 rounded-xl font-bold transition-all text-white"
        >
          ¡ENTENDIDO, MOSTRAR SISTEMA!
        </button>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [showMentor, setShowMentor] = useState(true);

  return (
    <HashRouter>
      {showMentor && <MentorIntro onDismiss={() => setShowMentor(false)} />}
      <Routes>
        <Route 
          path="/display" 
          element={
            <Layout title="VISOR DE EVENTO EN VIVO">
              <DisplayView />
            </Layout>
          } 
        />
        <Route 
          path="/upload" 
          element={
            <UploadView />
          } 
        />
        <Route path="/" element={<Navigate to="/display" replace />} />
        <Route path="*" element={<Navigate to="/display" replace />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
