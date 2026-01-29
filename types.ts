
export interface Photo {
  id: string;
  url: string;
  timestamp: number;
  author?: string;
  caption?: string;
}

export enum AppRoute {
  DISPLAY = 'display',
  UPLOAD = 'upload',
  SETUP = 'setup'
}

export interface SystemState {
  photos: Photo[];
  config: {
    eventName: string;
    brandColor: string;
    isLive: boolean;
  };
}
