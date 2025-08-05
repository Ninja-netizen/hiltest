import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Activity, Server, Clock, AlertTriangle, Users, Calendar } from 'lucide-react';

const kpiData = [
  {
    title: 'Active Jobs',
    value: '12',
    change: '+3',
    icon: Activity,
    color: 'bg-hil-blue-light',
    iconColor: 'text-hil-blue'
  },
  {
    title: 'Online Benches',
    value: '8/12',
    change: '67%',
    icon: Server,
    color: 'bg-hil-green-light',
    iconColor: 'text-hil-green'
  },
  {
    title: 'System Uptime',
    value: '99.8%',
    change: 'Excellent',
    icon: Clock,
    color: 'bg-blue-100',
    iconColor: 'text-blue-600'
  },
  {
    title: 'Open Alerts',
    value: '3',
    change: 'Critical',
    icon: AlertTriangle,
    color: 'bg-red-100',
    iconColor: 'text-red-600'
  }
];

const recentActivity = [
  { time: '14:32', event: 'Job JOB-127 completed on HIL-Bench-01', type: 'success' },
  { time: '14:30', event: 'Alert: High CPU temperature on HIL-Bench-04', type: 'warning' },
  { time: '14:25', event: 'User John Doe logged in', type: 'info' },
  { time: '14:20', event: 'Job JOB-126 started on HIL-Bench-02', type: 'info' },
  { time: '14:15', event: 'Bench HIL-Bench-03 went offline', type: 'error' }
];

const usageData = [
  { time: '10:00', cpu: 45, memory: 65 },
  { time: '11:00', cpu: 52, memory: 70 },
  { time: '12:00', cpu: 78, memory: 85 },
  { time: '13:00', cpu: 85, memory: 82 },
  { time: '14:00', cpu: 75, memory: 78 },
  { time: '15:00', cpu: 68, memory: 72 }
];

const benchData = [
  { name: 'HIL-01', jobs: 23 },
  { name: 'HIL-02', jobs: 18 },
  { name: 'HIL-03', jobs: 21 },
  { name: 'HIL-04', jobs: 15 },
  { name: 'HIL-05', jobs: 19 },
  { name: 'HIL-06', jobs: 16 }
];

export function Dashboard() {
  const getActivityBadgeVariant = (type: string) => {
    switch (type) {
      case 'success': return 'default';
      case 'warning': return 'default';
      case 'error': return 'destructive';
      case 'info': return 'secondary';
      default: return 'secondary';
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'success': return 'text-hil-green';
      case 'warning': return 'text-yellow-600';
      case 'error': return 'text-red-600';
      case 'info': return 'text-hil-blue';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1>Dashboard</h1>
        <p className="text-gray-600">Welcome to HIL Test Management System</p>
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
                    <p className="text-sm text-gray-500 mt-1">{kpi.change}</p>
                  </div>
                  <div className={`p-3 rounded-lg ${kpi.color}`}>
                    <Icon className={`h-6 w-6 ${kpi.iconColor}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Usage */}
        <Card>
          <CardHeader>
            <CardTitle>System Usage</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={usageData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="cpu" stroke="#00AEEF" strokeWidth={2} name="CPU %" />
                <Line type="monotone" dataKey="memory" stroke="#28C76F" strokeWidth={2} name="Memory %" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Jobs per Bench */}
        <Card>
          <CardHeader>
            <CardTitle>Jobs per Bench (Today)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={benchData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="jobs" fill="#28C76F" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center space-x-4 p-3 border rounded-lg">
                  <div className="text-sm text-gray-500 w-16">{activity.time}</div>
                  <div className="flex-1">
                    <p className={`text-sm ${getActivityColor(activity.type)}`}>
                      {activity.event}
                    </p>
                  </div>
                  <Badge variant={getActivityBadgeVariant(activity.type)}>
                    {activity.type}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="cursor-pointer hover:shadow-lg transition-shadow">
          <CardContent className="p-6 text-center">
            <Users className="h-8 w-8 mx-auto mb-3 text-hil-blue" />
            <h3 className="font-medium mb-1">Manage Users</h3>
            <p className="text-sm text-gray-600">Add, edit, or remove user accounts</p>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-lg transition-shadow">
          <CardContent className="p-6 text-center">
            <Calendar className="h-8 w-8 mx-auto mb-3 text-hil-green" />
            <h3 className="font-medium mb-1">Schedule Job</h3>
            <p className="text-sm text-gray-600">Create new test job schedules</p>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-lg transition-shadow">
          <CardContent className="p-6 text-center">
            <Server className="h-8 w-8 mx-auto mb-3 text-orange-600" />
            <h3 className="font-medium mb-1">Monitor Benches</h3>
            <p className="text-sm text-gray-600">View bench status and performance</p>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-lg transition-shadow">
          <CardContent className="p-6 text-center">
            <AlertTriangle className="h-8 w-8 mx-auto mb-3 text-red-600" />
            <h3 className="font-medium mb-1">View Alerts</h3>
            <p className="text-sm text-gray-600">Check system alerts and issues</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}