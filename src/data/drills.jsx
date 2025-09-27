// /src/data/drills.js
import { MdWhatshot, MdWaves, MdOutlineCropSquare } from 'react-icons/md';

export const drills = [
  {
    id: 'earthquake',
    title: 'Seismic Event',
    desc: 'Practice drop, cover, and hold on in a collapsing environment.',
    icon: <MdOutlineCropSquare />,
  },
  {
    id: 'fire',
    title: 'Urban Inferno',
    desc: 'Navigate a smoke-filled building and operate a fire extinguisher.',
    icon: <MdWhatshot />,
  },
  {
    id: 'flood',
    title: 'Flash Flood',
    desc: 'Identify hazards and reach higher ground before the water rises.',
    icon: <MdWaves />,
  },
];