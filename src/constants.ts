import { Track } from './types';

export const TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Horizon',
    artist: 'CyberPulse AI',
    cover: 'https://picsum.photos/seed/neon1/400/400',
    url: 'https://cdn.pixabay.com/audio/2022/03/10/audio_c3702D8A14.mp3', // Example royalty free link
  },
  {
    id: '2',
    title: 'Vapor Wave',
    artist: 'SyncWave AI',
    cover: 'https://picsum.photos/seed/neon2/400/400',
    url: 'https://cdn.pixabay.com/audio/2022/10/14/audio_32c4a35b43.mp3',
  },
  {
    id: '3',
    title: 'Digital Rain',
    artist: 'GlitchCore AI',
    cover: 'https://picsum.photos/seed/neon3/400/400',
    url: 'https://cdn.pixabay.com/audio/2023/05/29/audio_226b9a8f4c.mp3',
  },
];

export const GRID_SIZE = 20;
export const INITIAL_SPEED = 150;
export const SPEED_INCREMENT = 2;
export const MIN_SPEED = 60;
