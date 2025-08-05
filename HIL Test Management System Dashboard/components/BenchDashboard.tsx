import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Play, Square, RotateCcw, Cpu, HardDrive, Wifi, Zap, Activity } from 'lucide-react';

interface Bench {
  id: string;
  name: string;
  status: 'idle' | 'running' | 'offline' | 'error';
  cpu: number;
  ram: number;
  network: number;
  currentJob?: string;
  specs: {
    cpu: string;
    ram: string;
    network: string;
    power: string;
  };
}

const mockBenches: Bench[] = [
  {
    id: '1',
    name: 'HIL-Bench-01',
    status: 'running',
    cpu: 75,
    ram: 82,
    network: 45,
    currentJob: 'JOB-001',
    specs: {
      cpu: 'Intel Xeon E5-2680 v4',
      ram: '64GB DDR4',
      network: '10Gb Ethernet',
      power: '1200W PSU'
    }
  },
  {
    id: '2',
    name: 'HIL-Bench-02',
    status: 'idle',
    cpu: 15,
    ram: 25,
    network: 5,
    specs: {
      cpu: 'Intel Xeon E5-2680 v4',
      ram: '64GB DDR4',
      network: '10Gb Ethernet',
      power: '1200W PSU'
    }
  },
  {
    id: '3',
    name: 'HIL-Bench-03',
    status: 'running',
    cpu: 90,
    ram: 78,
    network: 60,
    currentJob: 'JOB-003',
    specs: {
      cpu: 'Intel Xeon E5-2680 v4',
      ram: '64GB DDR4',
      network: '10Gb Ethernet',
      power: '1200W PSU'
    }
  },
  {
    id: '4',
    name: 'HIL-Bench-04',
    status: 'error',
    cpu: 0,
    ram: 0,
    network: 0,
    specs: {
      cpu: 'Intel Xeon E5-2680 v4',
      ram: '64GB DDR4',
      network: '10Gb Ethernet',
      power: '1200W PSU'
    }
  },
  {
    id: '5',
    name: 'HIL-Bench-05',
    status: 'offline',
    cpu: 0,
    ram: 0,
    network: 0,
    specs: {
      cpu: 'Intel Xeon E5-2680 v4',
      ram: '64GB DDR4',
      network: '10Gb Ethernet',
      power: '1200W PSU'
    }
  },
  {
    id: '6',
    name: 'HIL-Bench-06',
    status: 'idle',
    cpu: 10,
    ram: 20,
    network: 2,
    specs: {
      cpu: 'Intel Xeon E5-2680 v4',
      ram: '64GB DDR4',
      network: '10Gb Ethernet',
      power: '1200W PSU'
    }
  }
];

const mockUsageData = [
  { time: '00:00', cpu: 45, ram: 65, network: 20 },
  { time: '04:00', cpu: 52, ram: 70, network: 25 },
  { time: '08:00', cpu: 78, ram: 85, network: 45 },
  { time: '12:00', cpu: 85, ram: 82, network: 55 },
  { time: '16:00', cpu: 75, ram: 78, network: 40 },
  { time: '20:00', cpu: 60, ram: 72, network: 30 }
];

const mockJobHistory = [
  { id: 'JOB-001', status: 'completed', user: 'John Doe', duration: '2h 15m', timestamp: '2024-01-15 10:00' },
  { id: 'JOB-002', status: 'failed', user: 'Jane Smith', duration: '45m', timestamp: '2024-01-15 08:00' },
  { id: 'JOB-003', status: 'completed', user: 'Mike Johnson', duration: '1h 30m', timestamp: '2024-01-14 16:00' },
  { id: 'JOB-004', status: 'completed', user: 'Sarah Wilson', duration: '3h 20m', timestamp: '2024-01-14 12:00' }
];

export function BenchDashboard() {
  const [selectedBench, setSelectedBench] = useState<Bench | null>(null);
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredBenches = mockBenches.filter(bench => 
    filterStatus === 'all' || bench.status === filterStatus
  );

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'running': return 'default';
      case 'idle': return 'secondary';
      case 'offline': return 'outline';
      case 'error': return 'destructive';
      default: return 'secondary';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': return 'bg-hil-blue';
      case 'idle': return 'bg-hil-green';
      case 'offline': return 'bg-gray-500';
      case 'error': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  if (selectedBench) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <Button variant="ghost" onClick={() => setSelectedBench(null)} className="mb-2">
              ← Back to Dashboard
            </Button>
            <h1>{selectedBench.name} - Detailed View</h1>
            <p className="text-gray-600">Real-time monitoring and control</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <Play className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm">
              <Square className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm">
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Bench Specifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Cpu className="h-5 w-5 mr-2" />
                Bench Specifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">CPU:</span>
                <span>{selectedBench.specs.cpu}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">RAM:</span>
                <span>{selectedBench.specs.ram}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Network:</span>
                <span>{selectedBench.specs.network}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Power:</span>
                <span>{selectedBench.specs.power}</span>
              </div>
            </CardContent>
          </Card>

          {/* Current Test Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="h-5 w-5 mr-2" />
                Current Test
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedBench.currentJob ? (
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Job ID:</span>
                    <span>{selectedBench.currentJob}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <Badge className={getStatusColor(selectedBench.status) + ' text-white'}>
                      {selectedBench.status}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Runtime:</span>
                    <span>1h 30m</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Progress:</span>
                    <span>65%</span>
                  </div>
                  <Progress value={65} className="w-full" />
                </div>
              ) : (
                <p className="text-gray-500 text-center py-8">No active test</p>
              )}
            </CardContent>
          </Card>

          {/* Resource Usage */}
          <Card>
            <CardHeader>
              <CardTitle>Resource Usage</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span>CPU Usage</span>
                  <span>{selectedBench.cpu}%</span>
                </div>
                <Progress value={selectedBench.cpu} className="w-full" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span>RAM Usage</span>
                  <span>{selectedBench.ram}%</span>
                </div>
                <Progress value={selectedBench.ram} className="w-full" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span>Network Usage</span>
                  <span>{selectedBench.network}%</span>
                </div>
                <Progress value={selectedBench.network} className="w-full" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Usage Charts */}
        <Card>
          <CardHeader>
            <CardTitle>Usage Trends (Last Hour)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={mockUsageData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="cpu" stroke="#00AEEF" strokeWidth={2} name="CPU %" />
                <Line type="monotone" dataKey="ram" stroke="#28C76F" strokeWidth={2} name="RAM %" />
                <Line type="monotone" dataKey="network" stroke="#FF6B35" strokeWidth={2} name="Network %" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Job History */}
        <Card>
          <CardHeader>
            <CardTitle>Job History</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Job ID</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Timestamp</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockJobHistory.map((job) => (
                  <TableRow key={job.id}>
                    <TableCell className="font-medium">{job.id}</TableCell>
                    <TableCell>
                      <Badge variant={job.status === 'completed' ? 'default' : 'destructive'}>
                        {job.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{job.user}</TableCell>
                    <TableCell>{job.duration}</TableCell>
                    <TableCell>{job.timestamp}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Bench Dashboard</h1>
          <p className="text-gray-600">Monitor and control HIL test benches</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <Tabs value={filterStatus} onValueChange={setFilterStatus} className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">All ({mockBenches.length})</TabsTrigger>
          <TabsTrigger value="running">
            Running ({mockBenches.filter(b => b.status === 'running').length})
          </TabsTrigger>
          <TabsTrigger value="idle">
            Idle ({mockBenches.filter(b => b.status === 'idle').length})
          </TabsTrigger>
          <TabsTrigger value="offline">
            Offline ({mockBenches.filter(b => b.status === 'offline').length})
          </TabsTrigger>
          <TabsTrigger value="error">
            Error ({mockBenches.filter(b => b.status === 'error').length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={filterStatus}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBenches.map((bench) => (
              <Card 
                key={bench.id} 
                className="hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => setSelectedBench(bench)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{bench.name}</CardTitle>
                    <Badge variant={getStatusBadgeVariant(bench.status)}>
                      {bench.status}
                    </Badge>
                  </div>
                  {bench.currentJob && (
                    <p className="text-sm text-gray-600">Running: {bench.currentJob}</p>
                  )}
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Resource usage mini charts */}
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>CPU</span>
                        <span>{bench.cpu}%</span>
                      </div>
                      <Progress value={bench.cpu} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>RAM</span>
                        <span>{bench.ram}%</span>
                      </div>
                      <Progress value={bench.ram} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Network</span>
                        <span>{bench.network}%</span>
                      </div>
                      <Progress value={bench.network} className="h-2" />
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex justify-between pt-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      disabled={bench.status === 'offline' || bench.status === 'error'}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Play className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      disabled={bench.status !== 'running'}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Square className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <RotateCcw className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}