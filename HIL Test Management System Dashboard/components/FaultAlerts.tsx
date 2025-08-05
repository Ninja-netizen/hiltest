import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AlertTriangle, Eye, Check, Clock, Filter } from 'lucide-react';

interface Alert {
  id: string;
  alertTime: string;
  benchName: string;
  faultType: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  status: 'open' | 'acknowledged' | 'resolved';
  jobId?: string;
  description: string;
  rcaField?: string;
}

const mockAlerts: Alert[] = [
  {
    id: 'ALT-001',
    alertTime: '2024-01-15 14:32:15',
    benchName: 'HIL-Bench-01',
    faultType: 'Temperature Threshold',
    severity: 'critical',
    status: 'open',
    jobId: 'JOB-127',
    description: 'CPU temperature exceeded 85°C during test execution',
    rcaField: ''
  },
  {
    id: 'ALT-002',
    alertTime: '2024-01-15 13:45:30',
    benchName: 'HIL-Bench-02',
    faultType: 'Network Connectivity',
    severity: 'high',
    status: 'acknowledged',
    jobId: 'JOB-125',
    description: 'Intermittent network connectivity issues detected',
    rcaField: 'Network switch port flapping - investigating hardware issue'
  },
  {
    id: 'ALT-003',
    alertTime: '2024-01-15 12:20:45',
    benchName: 'HIL-Bench-03',
    faultType: 'Memory Usage',
    severity: 'medium',
    status: 'resolved',
    jobId: 'JOB-123',
    description: 'Memory usage exceeded 90% threshold',
    rcaField: 'Memory leak in test script identified and fixed'
  },
  {
    id: 'ALT-004',
    alertTime: '2024-01-15 11:15:20',
    benchName: 'HIL-Bench-04',
    faultType: 'Test Timeout',
    severity: 'medium',
    status: 'resolved',
    jobId: 'JOB-121',
    description: 'Test execution exceeded expected duration',
    rcaField: 'Test script optimization required for better performance'
  },
  {
    id: 'ALT-005',
    alertTime: '2024-01-15 10:30:10',
    benchName: 'HIL-Bench-01',
    faultType: 'Hardware Failure',
    severity: 'critical',
    status: 'resolved',
    description: 'CAN bus communication failure detected',
    rcaField: 'Replaced faulty CAN interface card'
  }
];

const mockMetricsData = [
  { time: '10:00', cpu: 65, memory: 70, network: 45 },
  { time: '10:15', cpu: 72, memory: 75, network: 50 },
  { time: '10:30', cpu: 85, memory: 82, network: 55 },
  { time: '10:45', cpu: 90, memory: 88, network: 60 },
  { time: '11:00', cpu: 88, memory: 85, network: 58 },
  { time: '11:15', cpu: 82, memory: 80, network: 52 }
];

export function FaultAlerts() {
  const [alerts] = useState<Alert[]>(mockAlerts);
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [timeFilter, setTimeFilter] = useState('all');
  const [benchFilter, setBenchFilter] = useState('all');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredAlerts = alerts.filter(alert => {
    const benchMatch = benchFilter === 'all' || alert.benchName === benchFilter;
    const severityMatch = severityFilter === 'all' || alert.severity === severityFilter;
    const statusMatch = statusFilter === 'all' || alert.status === statusFilter;
    return benchMatch && severityMatch && statusMatch;
  });

  const getSeverityBadgeVariant = (severity: string) => {
    switch (severity) {
      case 'critical': return 'destructive';
      case 'high': return 'default';
      case 'medium': return 'secondary';
      case 'low': return 'outline';
      default: return 'secondary';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'open': return 'destructive';
      case 'acknowledged': return 'default';
      case 'resolved': return 'secondary';
      default: return 'secondary';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'text-red-600';
      case 'acknowledged': return 'text-yellow-600';
      case 'resolved': return 'text-hil-green';
      default: return 'text-gray-600';
    }
  };

  const acknowledgeAlert = (alertId: string) => {
    // In a real app, this would update the backend
    console.log(`Acknowledging alert ${alertId}`);
  };

  const resolveAlert = (alertId: string) => {
    // In a real app, this would update the backend
    console.log(`Resolving alert ${alertId}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Fault Alert System</h1>
          <p className="text-gray-600">Monitor and manage system alerts and incidents</p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Badge variant="destructive" className="px-3">
            {filteredAlerts.filter(a => a.status === 'open').length} Open
          </Badge>
          <Badge variant="default" className="px-3">
            {filteredAlerts.filter(a => a.status === 'acknowledged').length} Acknowledged
          </Badge>
          <Badge variant="secondary" className="px-3">
            {filteredAlerts.filter(a => a.status === 'resolved').length} Resolved
          </Badge>
        </div>
      </div>

      {/* Filter Bar */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <Filter className="h-4 w-4 text-gray-500" />
            <div className="flex items-center space-x-2">
              <Label>Time Range:</Label>
              <Select value={timeFilter} onValueChange={setTimeFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Time</SelectItem>
                  <SelectItem value="1h">Last Hour</SelectItem>
                  <SelectItem value="24h">Last 24h</SelectItem>
                  <SelectItem value="7d">Last 7 Days</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center space-x-2">
              <Label>Bench:</Label>
              <Select value={benchFilter} onValueChange={setBenchFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Benches</SelectItem>
                  <SelectItem value="HIL-Bench-01">HIL-Bench-01</SelectItem>
                  <SelectItem value="HIL-Bench-02">HIL-Bench-02</SelectItem>
                  <SelectItem value="HIL-Bench-03">HIL-Bench-03</SelectItem>
                  <SelectItem value="HIL-Bench-04">HIL-Bench-04</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center space-x-2">
              <Label>Severity:</Label>
              <Select value={severityFilter} onValueChange={setSeverityFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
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
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="acknowledged">Acknowledged</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Alerts Table */}
      <Card>
        <CardHeader>
          <CardTitle>Alerts ({filteredAlerts.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Alert Time</TableHead>
                <TableHead>Bench Name</TableHead>
                <TableHead>Fault Type</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Job ID</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAlerts.map((alert) => (
                <TableRow key={alert.id}>
                  <TableCell>{alert.alertTime}</TableCell>
                  <TableCell className="font-medium">{alert.benchName}</TableCell>
                  <TableCell>{alert.faultType}</TableCell>
                  <TableCell>
                    <Badge variant={getSeverityBadgeVariant(alert.severity)}>
                      {alert.severity}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadgeVariant(alert.status)}>
                      {alert.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{alert.jobId || '-'}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => setSelectedAlert(alert)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-3xl">
                          <DialogHeader>
                            <DialogTitle>Alert Details - {alert.id}</DialogTitle>
                          </DialogHeader>
                          {selectedAlert && (
                            <div className="space-y-6">
                              {/* Alert Info */}
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label>Alert Time</Label>
                                  <p>{selectedAlert.alertTime}</p>
                                </div>
                                <div>
                                  <Label>Bench Name</Label>
                                  <p>{selectedAlert.benchName}</p>
                                </div>
                                <div>
                                  <Label>Fault Type</Label>
                                  <p>{selectedAlert.faultType}</p>
                                </div>
                                <div>
                                  <Label>Severity</Label>
                                  <Badge variant={getSeverityBadgeVariant(selectedAlert.severity)}>
                                    {selectedAlert.severity}
                                  </Badge>
                                </div>
                                <div>
                                  <Label>Status</Label>
                                  <Badge variant={getStatusBadgeVariant(selectedAlert.status)}>
                                    {selectedAlert.status}
                                  </Badge>
                                </div>
                                <div>
                                  <Label>Linked Job</Label>
                                  <p>{selectedAlert.jobId || 'None'}</p>
                                </div>
                              </div>

                              {/* Description */}
                              <div>
                                <Label>Error Message</Label>
                                <p className="mt-1 p-3 bg-gray-50 rounded border">{selectedAlert.description}</p>
                              </div>

                              {/* Metrics Snapshot */}
                              <div>
                                <Label>Metrics Snapshot</Label>
                                <div className="mt-2 h-64">
                                  <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={mockMetricsData}>
                                      <CartesianGrid strokeDasharray="3 3" />
                                      <XAxis dataKey="time" />
                                      <YAxis />
                                      <Tooltip />
                                      <Line type="monotone" dataKey="cpu" stroke="#00AEEF" strokeWidth={2} name="CPU %" />
                                      <Line type="monotone" dataKey="memory" stroke="#28C76F" strokeWidth={2} name="Memory %" />
                                      <Line type="monotone" dataKey="network" stroke="#FF6B35" strokeWidth={2} name="Network %" />
                                    </LineChart>
                                  </ResponsiveContainer>
                                </div>
                              </div>

                              {/* RCA Field */}
                              <div>
                                <Label htmlFor="rca">Root Cause Analysis</Label>
                                <Textarea 
                                  id="rca"
                                  className="mt-1"
                                  placeholder="Enter root cause analysis and resolution details..."
                                  value={selectedAlert.rcaField}
                                  rows={3}
                                />
                              </div>

                              {/* Action Buttons */}
                              <div className="flex justify-end space-x-2">
                                {selectedAlert.status === 'open' && (
                                  <Button 
                                    variant="outline"
                                    onClick={() => acknowledgeAlert(selectedAlert.id)}
                                  >
                                    <Clock className="h-4 w-4 mr-2" />
                                    Acknowledge
                                  </Button>
                                )}
                                {selectedAlert.status !== 'resolved' && (
                                  <Button 
                                    className="bg-hil-green hover:bg-hil-green/90"
                                    onClick={() => resolveAlert(selectedAlert.id)}
                                  >
                                    <Check className="h-4 w-4 mr-2" />
                                    Resolve
                                  </Button>
                                )}
                              </div>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}