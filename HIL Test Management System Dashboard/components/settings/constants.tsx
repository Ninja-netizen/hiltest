export interface ApiToken {
  id: string;
  name: string;
  token: string;
  created: string;
  expires: string;
  lastUsed: string;
  status: 'active' | 'expired';
}

export interface BenchCluster {
  id: string;
  name: string;
  description: string;
  benches: string[];
  created: string;
}

export const mockTokens: ApiToken[] = [
  {
    id: '1',
    name: 'Production API Key',
    token: 'hil_prod_abc123...def456',
    created: '2024-01-01',
    expires: '2024-12-31',
    lastUsed: '2024-01-15 14:30:00',
    status: 'active'
  },
  {
    id: '2',
    name: 'Test Automation',
    token: 'hil_test_xyz789...uvw012',
    created: '2024-01-10',
    expires: '2024-06-30',
    lastUsed: '2024-01-15 10:15:00',
    status: 'active'
  },
  {
    id: '3',
    name: 'Legacy Integration',
    token: 'hil_legacy_old123...exp789',
    created: '2023-06-01',
    expires: '2024-01-01',
    lastUsed: '2023-12-28 16:45:00',
    status: 'expired'
  }
];

export const mockClusters: BenchCluster[] = [
  {
    id: '1',
    name: 'Production Cluster',
    description: 'Main production test benches for critical testing',
    benches: ['HIL-Bench-01', 'HIL-Bench-02', 'HIL-Bench-03'],
    created: '2024-01-01'
  },
  {
    id: '2',
    name: 'Development Cluster',
    description: 'Development and testing environment',
    benches: ['HIL-Bench-04', 'HIL-Bench-05'],
    created: '2024-01-05'
  },
  {
    id: '3',
    name: 'Maintenance Cluster',
    description: 'Benches undergoing maintenance or calibration',
    benches: ['HIL-Bench-06'],
    created: '2024-01-10'
  }
];

export const availableBenches = [
  'HIL-Bench-01', 'HIL-Bench-02', 'HIL-Bench-03', 
  'HIL-Bench-04', 'HIL-Bench-05', 'HIL-Bench-06'
];