
import { Photo } from '../types';

/**
 * MENTOR TIP: Actualmente usamos localStorage para una velocidad máxima en el evento.
 * Si decides escalar a 10,000 personas, aquí es donde reemplazarías esta lógica
 * por una llamada a una API (fetch) conectada a Google Drive o Supabase.
 */

const STORAGE_KEY = 'photostream_vault';

export const storageService = {
  getPhotos: (): Photo[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error("Error leyendo storage", e);
      return [];
    }
  },

  savePhoto: (photo: Photo) => {
    // Fase 1: Guardado Local (Sincronización instantánea)
    const photos = storageService.getPhotos();
    const updated = [photo, ...photos];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    
    // Notificar a la interfaz
    window.dispatchEvent(new CustomEvent('photostream_update', { detail: updated }));
    
    /**
     * FASE 2 (Seguridad): Lo que mencionaba el bot de Vercel. 
     * Si tuviéramos un servidor, aquí haríamos:
     * await fetch('/api/photos', { method: 'POST', body: JSON.stringify(photo) });
     */
  },

  clearAll: () => {
    localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new CustomEvent('photostream_update', { detail: [] }));
    window.dispatchEvent(new StorageEvent('storage', { key: STORAGE_KEY, newValue: null }));
  }
};
