import { RegionInfo } from '@/types/marine';

export const OCEAN_REGIONS: RegionInfo[] = [
  {
    id: 'nio',
    name: 'Northern Indian Ocean (Basin)',
    code: 'NIO',
    description: 'Comprehensive tropical basin covering Arabian Sea, Bay of Bengal, and north of equator',
    bounds: [[0, 45], [26, 100]],
    center: [14.0, 76.0],
    zoom: 5,
  },
  {
    id: 'as',
    name: 'Arabian Sea',
    code: 'AS',
    description: 'North-western Indian Ocean bounded by Indian subcontinent, Arabian Peninsula, and Horn of Africa',
    bounds: [[8, 50], [25, 77]],
    center: [17.5, 65.0],
    zoom: 6,
  },
  {
    id: 'bob',
    name: 'Bay of Bengal',
    code: 'BoB',
    description: 'North-eastern Indian Ocean characterized by massive freshwater influx from Ganges-Brahmaputra and high thermal stratification',
    bounds: [[5, 78], [23, 98]],
    center: [15.0, 88.0],
    zoom: 6,
  },
  {
    id: 'eio',
    name: 'Equatorial Indian Ocean',
    code: 'EIO',
    description: 'Tropical inter-basin corridor strongly influenced by Indian Ocean Dipole (IOD) and Madden-Julian Oscillation',
    bounds: [[-5, 55], [5, 95]],
    center: [0.0, 75.0],
    zoom: 6,
  },
  {
    id: 'lak',
    name: 'Lakshadweep Sea',
    code: 'LAK',
    description: 'Marginal sea bordering southwest India and Maldives, high density of coral atolls vulnerable to thermal bleaching',
    bounds: [[7, 71], [14, 76]],
    center: [10.5, 73.0],
    zoom: 7,
  },
  {
    id: 'and',
    name: 'Andaman & Nicobar Sea',
    code: 'AND',
    description: 'Eastern marginal basin enclosed by Andaman-Nicobar archipelago and Malay peninsula',
    bounds: [[6, 91], [15, 97]],
    center: [11.0, 94.0],
    zoom: 7,
  },
];

export const DEFAULT_REGION = OCEAN_REGIONS[0];
