
import { Photo } from '../types';

const STORAGE_KEY = 'photostream_vault';

export const storageService = {
  getPhotos: (): Photo[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  savePhoto: (photo: Photo) => {
    const photos = storageService.getPhotos();
    const updated = [photo, ...photos];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    
    // Notificar a la pestaña actual
    window.dispatchEvent(new CustomEvent('photostream_update', { detail: updated }));
  },

  clearAll: () => {
    localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new CustomEvent('photostream_update', { detail: [] }));
    // Sincronizar con otras pestañas
    window.dispatchEvent(new StorageEvent('storage', { key: STORAGE_KEY, newValue: null }));
  }
};
