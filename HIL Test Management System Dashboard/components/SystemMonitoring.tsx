import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { Activity, Server, Clock, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';

const kpiData = [
  {
    title: 'Total Jobs Today',
    value: '127',
    change: '+12%',
    trend: 'up',
    icon: Activity
  },
  {
    title: 'Active Benches',
    value: '8/12',
    change: '67%',
    trend: 'stable',
    icon: Server
  },
  {
    title: 'System Uptime',
    value: '99.8%',
    change: '+0.2%',
    trend: 'up',
    icon: Clock
  },
  {
    title: 'Job Failures',
    value: '3',
    change: '-50%',
    trend: 'down',
    icon: AlertTriangle
  }
];

const usageTrendData = [
  { time: '00:00', cpu: 45, ram: 65, network: 20 },
  { time: '02:00', cpu: 42, ram: 62, network: 18 },
  { time: '04:00', cpu: 52, ram: 70, network: 25 },
  { time: '06:00', cpu: 60, ram: 75, network: 30 },
  { time: '08:00', cpu: 78, ram: 85, network: 45 },
  { time: '10:00', cpu: 85, ram: 82, network: 55 },
  { time: '12:00', cpu: 82, ram: 88, network: 50 },
  { time: '14:00', cpu: 75, ram: 78, network: 40 },
  { time: '16:00', cpu: 68, ram: 72, network: 35 },
  { time: '18:00', cpu: 60, ram: 72, network: 30 },
  { time: '20:00', cpu: 55, ram: 68, network: 25 },
  { time: '22:00', cpu: 48, ram: 65, network: 22 }
];

const jobThroughputData = [
  { bench: 'HIL-01', jobs: 23, efficiency: 92 },
  { bench: 'HIL-02', jobs: 18, efficiency: 89 },
  { bench: 'HIL-03', jobs: 21, efficiency: 95 },
  { bench: 'HIL-04', jobs: 15, efficiency: 87 },
  { bench: 'HIL-05', jobs: 19, efficiency: 91 },
  { bench: 'HIL-06', jobs: 16, efficiency: 88 }
];

const heatmapData = [
  { hour: 0, bench: 'HIL-01', usage: 20 },
  { hour: 1, bench: 'HIL-01', usage: 15 },
  { hour: 2, bench: 'HIL-01', usage: 10 },
  { hour: 3, bench: 'HIL-01', usage: 12 },
  { hour: 4, bench: 'HIL-01', usage: 25 },
  { hour: 5, bench: 'HIL-01', usage: 30 },
  { hour: 6, bench: 'HIL-01', usage: 45 },
  { hour: 7, bench: 'HIL-01', usage: 60 },
  { hour: 8, bench: 'HIL-01', usage: 85 },
  { hour: 9, bench: 'HIL-01', usage: 90 },
  { hour: 10, bench: 'HIL-01', usage: 88 },
  { hour: 11, bench: 'HIL-01', usage: 92 }
];

const recentAlerts = [
  {
    id: 1,
    message: 'HIL-Bench-04 CPU temperature exceeded threshold',
    severity: 'critical',
    time: '2 minutes ago',
    bench: 'HIL-Bench-04'
  },
  {
    id: 2,
    message: 'Network connectivity issue on HIL-Bench-02',
    severity: 'warning',
    time: '15 minutes ago',
    bench: 'HIL-Bench-02'
  },
  {
    id: 3,
    message: 'Job JOB-125 completed with warnings',
    severity: 'info',
    time: '32 minutes ago',
    bench: 'HIL-Bench-01'
  },
  {
    id: 4,
    message: 'Memory usage high on HIL-Bench-03',
    severity: 'warning',
    time: '1 hour ago',
    bench: 'HIL-Bench-03'
  },
  {
    id: 5,
    message: 'Scheduled maintenance completed on HIL-Bench-06',
    severity: 'info',
    time: '2 hours ago',
    bench: 'HIL-Bench-06'
  }
];

export function SystemMonitoring() {
  const getSeverityBadgeVariant = (severity: string) => {
    switch (severity) {
      case 'critical': return 'destructive';
      case 'warning': return 'default';
      case 'info': return 'secondary';
      default: return 'secondary';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-500';
      case 'warning': return 'bg-yellow-500';
      case 'info': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const getHeatmapColor = (usage: number) => {
    if (usage < 25) return '#e8f5e8';
    if (usage < 50) return '#a8d8a8';
    if (usage < 75) return '#68bb68';
    return '#28C76F';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>System Monitoring</h1>
          <p className="text-gray-600">Real-time infrastructure monitoring and analytics</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <Select defaultValue="24h">
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1h">Last Hour</SelectItem>
              <SelectItem value="24h">Last 24h</SelectItem>
              <SelectItem value="7d">Last 7 Days</SelectItem>
              <SelectItem value="30d">Last 30 Days</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="all">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Resources</SelectItem>
              <SelectItem value="cpu">CPU Only</SelectItem>
              <SelectItem value="memory">Memory Only</SelectItem>
              <SelectItem value="network">Network Only</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{kpi.title}</p>
                    <p className="text-2xl font-semibold">{kpi.value}</p>
                    <div className="flex items-center mt-2">
                      {kpi.trend === 'up' && <TrendingUp className="h-4 w-4 text-hil-green mr-1" />}
                      {kpi.trend === 'down' && <TrendingDown className="h-4 w-4 text-red-500 mr-1" />}
                      <span className={`text-sm ${
                        kpi.trend === 'up' ? 'text-hil-green' : 
                        kpi.trend === 'down' ? 'text-red-500' : 'text-gray-500'
                      }`}>
                        {kpi.change}
                      </span>
                    </div>
                  </div>
                  <div className={`p-3 rounded-lg ${
                    index === 0 ? 'bg-hil-blue-light' :
                    index === 1 ? 'bg-hil-green-light' :
                    index === 2 ? 'bg-blue-100' : 'bg-red-100'
                  }`}>
                    <Icon className={`h-6 w-6 ${
                      index === 0 ? 'text-hil-blue' :
                      index === 1 ? 'text-hil-green' :
                      index === 2 ? 'text-blue-600' : 'text-red-600'
                    }`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* CPU/RAM Usage Trends */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Resource Usage Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={usageTrendData}>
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

        {/* Job Throughput */}
        <Card>
          <CardHeader>
            <CardTitle>Job Throughput per Bench</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={jobThroughputData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="bench" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="jobs" fill="#00AEEF" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Bench Usage Heatmap */}
        <Card>
          <CardHeader>
            <CardTitle>Bench Usage Heatmap</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="text-sm text-gray-600 mb-4">Last 12 hours</div>
              <div className="grid grid-cols-12 gap-1">
                {Array.from({ length: 12 }, (_, hour) => (
                  <div key={hour} className="text-xs text-center text-gray-500">
                    {hour.toString().padStart(2, '0')}
                  </div>
                ))}
              </div>
              {['HIL-01', 'HIL-02', 'HIL-03', 'HIL-04', 'HIL-05', 'HIL-06'].map((bench) => (
                <div key={bench} className="flex items-center">
                  <div className="w-16 text-sm text-gray-700">{bench}</div>
                  <div className="flex-1 grid grid-cols-12 gap-1">
                    {Array.from({ length: 12 }, (_, hour) => {
                      const usage = Math.floor(Math.random() * 100);
                      return (
                        <div
                          key={hour}
                          className="h-6 rounded"
                          style={{ backgroundColor: getHeatmapColor(usage) }}
                          title={`${usage}% usage`}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Alerts */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Alerts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentAlerts.map((alert) => (
              <div key={alert.id} className="flex items-start space-x-4 p-4 rounded-lg border">
                <div className={`w-3 h-3 rounded-full mt-1 ${getSeverityColor(alert.severity)}`} />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-medium">{alert.message}</p>
                    <div className="flex items-center space-x-2">
                      <Badge variant={getSeverityBadgeVariant(alert.severity)}>
                        {alert.severity}
                      </Badge>
                      <span className="text-sm text-gray-500">{alert.time}</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">Bench: {alert.bench}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}