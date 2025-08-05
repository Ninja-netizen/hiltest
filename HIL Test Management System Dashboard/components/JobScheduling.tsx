import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Input } from './ui/input';
import { Plus, Play, Square, Eye, Calendar as CalendarIcon, Clock, Filter } from 'lucide-react';

interface Job {
  id: string;
  testSuite: string;
  bench: string;
  status: 'completed' | 'running' | 'queued' | 'failed';
  priority: 'critical' | 'high' | 'normal' | 'low';
  scheduledTime: string;
  elapsedTime?: string;
  user: string;
}

const mockJobs: Job[] = [
  {
    id: 'JOB-001',
    testSuite: 'ECU Validation Suite',
    bench: 'HIL-Bench-01',
    status: 'running',
    priority: 'high',
    scheduledTime: '2024-01-15 10:00:00',
    elapsedTime: '1h 30m',
    user: 'John Doe'
  },
  {
    id: 'JOB-002',
    testSuite: 'Sensor Calibration Tests',
    bench: 'HIL-Bench-02',
    status: 'queued',
    priority: 'normal',
    scheduledTime: '2024-01-15 12:00:00',
    user: 'Jane Smith'
  },
  {
    id: 'JOB-003',
    testSuite: 'Network Protocol Tests',
    bench: 'HIL-Bench-03',
    status: 'completed',
    priority: 'critical',
    scheduledTime: '2024-01-15 08:00:00',
    elapsedTime: '2h 15m',
    user: 'Mike Johnson'
  },
  {
    id: 'JOB-004',
    testSuite: 'Performance Regression',
    bench: 'HIL-Bench-01',
    status: 'failed',
    priority: 'high',
    scheduledTime: '2024-01-15 09:00:00',
    elapsedTime: '45m',
    user: 'Sarah Wilson'
  }
];

const testSuites = [
  'ECU Validation Suite',
  'Sensor Calibration Tests',
  'Network Protocol Tests',
  'Performance Regression',
  'Safety Critical Tests',
  'Integration Test Suite'
];

const benches = [
  { name: 'HIL-Bench-01', status: 'available' },
  { name: 'HIL-Bench-02', status: 'busy' },
  { name: 'HIL-Bench-03', status: 'available' },
  { name: 'HIL-Bench-04', status: 'maintenance' }
];

const scriptVersions = [
  'v2.1.3 (latest)',
  'v2.1.2',
  'v2.1.1',
  'v2.0.9',
  'v2.0.8'
];

export function JobScheduling() {
  const [scheduleNow, setScheduleNow] = useState(true);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [benchFilter, setBenchFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');

  const filteredJobs = mockJobs.filter(job => {
    const benchMatch = benchFilter === 'all' || job.bench === benchFilter;
    const statusMatch = statusFilter === 'all' || job.status === statusFilter;
    const priorityMatch = priorityFilter === 'all' || job.priority === priorityFilter;
    return benchMatch && statusMatch && priorityMatch;
  });

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'completed': return 'default';
      case 'running': return 'default';
      case 'queued': return 'secondary';
      case 'failed': return 'destructive';
      default: return 'secondary';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-hil-green text-white';
      case 'running': return 'bg-hil-blue text-white';
      case 'queued': return 'bg-yellow-500 text-white';
      case 'failed': return 'bg-red-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getPriorityBadgeVariant = (priority: string) => {
    switch (priority) {
      case 'critical': return 'destructive';
      case 'high': return 'default';
      case 'normal': return 'secondary';
      case 'low': return 'outline';
      default: return 'secondary';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1>Job Scheduling</h1>
        <p className="text-gray-600">Create and manage test job schedules</p>
      </div>

      <Tabs defaultValue="create" className="space-y-6">
        <TabsList>
          <TabsTrigger value="create">Create Test Job</TabsTrigger>
          <TabsTrigger value="queue">Job Queue</TabsTrigger>
        </TabsList>

        <TabsContent value="create" className="space-y-6">
          <Card className="max-w-2xl">
            <CardHeader>
              <CardTitle>Create Test Job</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Step 1: Test Suite Selection */}
              <div className="space-y-2">
                <Label>Test Suite</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select test suite" />
                  </SelectTrigger>
                  <SelectContent>
                    {testSuites.map((suite) => (
                      <SelectItem key={suite} value={suite}>{suite}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Step 2: HIL Bench Selection */}
              <div className="space-y-2">
                <Label>HIL Bench</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select HIL bench" />
                  </SelectTrigger>
                  <SelectContent>
                    {benches.map((bench) => (
                      <SelectItem 
                        key={bench.name} 
                        value={bench.name}
                        disabled={bench.status !== 'available'}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span>{bench.name}</span>
                          <Badge 
                            variant={bench.status === 'available' ? 'default' : 'secondary'}
                            className="ml-2"
                          >
                            {bench.status}
                          </Badge>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Step 3: Priority Selection */}
              <div className="space-y-2">
                <Label>Priority</Label>
                <div className="flex space-x-2">
                  {['critical', 'high', 'normal', 'low'].map((priority) => (
                    <Button
                      key={priority}
                      variant="outline"
                      size="sm"
                      className="capitalize"
                    >
                      {priority}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Step 4: Scheduling */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Switch 
                    checked={scheduleNow} 
                    onCheckedChange={setScheduleNow}
                    className="data-[state=checked]:bg-hil-blue"
                  />
                  <Label>Schedule Now</Label>
                </div>

                {!scheduleNow && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Date</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="justify-start">
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {selectedDate ? selectedDate.toDateString() : 'Pick a date'}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={selectedDate}
                            onSelect={setSelectedDate}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                    <div className="space-y-2">
                      <Label>Time</Label>
                      <div className="flex space-x-2">
                        <Input type="time" className="w-full" />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Step 5: Script Version */}
              <div className="space-y-2">
                <Label>Script Version</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select script version" />
                  </SelectTrigger>
                  <SelectContent>
                    {scriptVersions.map((version) => (
                      <SelectItem key={version} value={version}>{version}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <Button className="w-full bg-hil-green hover:bg-hil-green/90">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Job
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="queue" className="space-y-6">
          {/* Filter Bar */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-4">
                <Filter className="h-4 w-4 text-gray-500" />
                <div className="flex items-center space-x-2">
                  <Label>Bench:</Label>
                  <Select value={benchFilter} onValueChange={setBenchFilter}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Benches</SelectItem>
                      {benches.map((bench) => (
                        <SelectItem key={bench.name} value={bench.name}>
                          {bench.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center space-x-2">
                  <Label>Status:</Label>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="running">Running</SelectItem>
                      <SelectItem value="queued">Queued</SelectItem>
                      <SelectItem value="failed">Failed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center space-x-2">
                  <Label>Priority:</Label>
                  <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Priorities</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Job Queue Table */}
          <Card>
            <CardHeader>
              <CardTitle>Job Queue ({filteredJobs.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Job ID</TableHead>
                    <TableHead>Test Suite</TableHead>
                    <TableHead>Bench</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Scheduled Time</TableHead>
                    <TableHead>Elapsed Time</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredJobs.map((job) => (
                    <TableRow key={job.id}>
                      <TableCell className="font-medium">{job.id}</TableCell>
                      <TableCell>{job.testSuite}</TableCell>
                      <TableCell>{job.bench}</TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(job.status)}>
                          {job.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getPriorityBadgeVariant(job.priority)}>
                          {job.priority}
                        </Badge>
                      </TableCell>
                      <TableCell>{job.scheduledTime}</TableCell>
                      <TableCell>{job.elapsedTime || '-'}</TableCell>
                      <TableCell>{job.user}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          {job.status === 'running' || job.status === 'queued' ? (
                            <Button variant="ghost" size="sm">
                              <Square className="h-4 w-4" />
                            </Button>
                          ) : (
                            <Button variant="ghost" size="sm">
                              <Play className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}