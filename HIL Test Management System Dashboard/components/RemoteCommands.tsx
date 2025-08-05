import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { Play, Square, RotateCcw, Upload, Terminal, Clock } from 'lucide-react';

interface CommandLog {
  timestamp: string;
  command: string;
  status: 'success' | 'error' | 'pending';
  output: string;
}

interface CommandHistory {
  id: string;
  command: string;
  user: string;
  timestamp: string;
  result: 'success' | 'failed' | 'pending';
  bench: string;
}

const mockLogs: CommandLog[] = [
  {
    timestamp: '2024-01-15 14:32:15',
    command: 'start_test',
    status: 'success',
    output: 'Test JOB-127 started successfully on HIL-Bench-01'
  },
  {
    timestamp: '2024-01-15 14:31:45',
    command: 'load_config',
    status: 'success',
    output: 'Configuration test_config_v2.1.xml loaded'
  },
  {
    timestamp: '2024-01-15 14:31:30',
    command: 'reset_bench',
    status: 'success',
    output: 'Bench HIL-Bench-01 reset completed'
  },
  {
    timestamp: '2024-01-15 14:30:12',
    command: 'stop_test',
    status: 'error',
    output: 'Error: No active test found to stop'
  },
  {
    timestamp: '2024-01-15 14:29:55',
    command: 'system_status',
    status: 'success',
    output: 'System status: All components operational'
  }
];

const mockHistory: CommandHistory[] = [
  {
    id: '1',
    command: 'Start Test',
    user: 'John Doe',
    timestamp: '2024-01-15 14:32:15',
    result: 'success',
    bench: 'HIL-Bench-01'
  },
  {
    id: '2',
    command: 'Load Config',
    user: 'John Doe',
    timestamp: '2024-01-15 14:31:45',
    result: 'success',
    bench: 'HIL-Bench-01'
  },
  {
    id: '3',
    command: 'Reset Bench',
    user: 'Jane Smith',
    timestamp: '2024-01-15 14:31:30',
    result: 'success',
    bench: 'HIL-Bench-02'
  },
  {
    id: '4',
    command: 'Stop Test',
    user: 'Mike Johnson',
    timestamp: '2024-01-15 14:30:12',
    result: 'failed',
    bench: 'HIL-Bench-03'
  }
];

const configOptions = [
  'test_config_v2.1.xml',
  'ecu_validation_config.xml',
  'sensor_calibration_config.xml',
  'network_test_config.xml',
  'performance_config.xml'
];

export function RemoteCommands() {
  const [selectedBench, setSelectedBench] = useState('');
  const [selectedConfig, setSelectedConfig] = useState('');
  const [logs, setLogs] = useState<CommandLog[]>(mockLogs);

  const executeCommand = (command: string) => {
    if (!selectedBench) {
      alert('Please select a bench first');
      return;
    }

    const newLog: CommandLog = {
      timestamp: new Date().toLocaleString(),
      command: command,
      status: 'pending',
      output: `Executing ${command} on ${selectedBench}...`
    };

    setLogs(prev => [newLog, ...prev]);

    // Simulate command execution
    setTimeout(() => {
      const success = Math.random() > 0.2; // 80% success rate
      const updatedLog: CommandLog = {
        ...newLog,
        status: success ? 'success' : 'error',
        output: success 
          ? `${command} completed successfully on ${selectedBench}`
          : `Error executing ${command} on ${selectedBench}: Connection timeout`
      };

      setLogs(prev => prev.map(log => 
        log.timestamp === newLog.timestamp ? updatedLog : log
      ));
    }, 2000);
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'success': return 'default';
      case 'failed': return 'destructive';
      case 'pending': return 'secondary';
      default: return 'secondary';
    }
  };

  const getLogStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'text-hil-green';
      case 'error': return 'text-red-500';
      case 'pending': return 'text-yellow-500';
      default: return 'text-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1>Remote Command Panel</h1>
        <p className="text-gray-600">Execute commands and monitor HIL bench operations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Command Panel */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Bench Selection</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Select Bench</label>
                <Select value={selectedBench} onValueChange={setSelectedBench}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a bench" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="HIL-Bench-01">HIL-Bench-01</SelectItem>
                    <SelectItem value="HIL-Bench-02">HIL-Bench-02</SelectItem>
                    <SelectItem value="HIL-Bench-03">HIL-Bench-03</SelectItem>
                    <SelectItem value="HIL-Bench-04">HIL-Bench-04</SelectItem>
                    <SelectItem value="HIL-Bench-05">HIL-Bench-05</SelectItem>
                    <SelectItem value="HIL-Bench-06">HIL-Bench-06</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {selectedBench && (
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm font-medium">Selected: {selectedBench}</p>
                  <p className="text-xs text-gray-600">Status: Available</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Commands</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                className="w-full justify-start bg-hil-green hover:bg-hil-green/90"
                onClick={() => executeCommand('start_test')}
                disabled={!selectedBench}
              >
                <Play className="h-4 w-4 mr-2" />
                Start Test
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => executeCommand('stop_test')}
                disabled={!selectedBench}
              >
                <Square className="h-4 w-4 mr-2" />
                Stop Test
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => executeCommand('reset_bench')}
                disabled={!selectedBench}
              >
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset Bench
              </Button>

              <div className="space-y-2">
                <label className="text-sm font-medium">Load Configuration</label>
                <Select value={selectedConfig} onValueChange={setSelectedConfig}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select config file" />
                  </SelectTrigger>
                  <SelectContent>
                    {configOptions.map((config) => (
                      <SelectItem key={config} value={config}>{config}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => executeCommand(`load_config: ${selectedConfig}`)}
                  disabled={!selectedBench || !selectedConfig}
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Load Config
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Live Log Viewer */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Terminal className="h-5 w-5 mr-2" />
                Live Command Log
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96 w-full rounded border bg-black p-4">
                <div className="space-y-2 font-mono text-sm">
                  {logs.map((log, index) => (
                    <div key={index} className="flex flex-col space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-400">[{log.timestamp}]</span>
                        <span className={`font-medium ${getLogStatusColor(log.status)}`}>
                          {log.command}
                        </span>
                        <Badge 
                          variant={log.status === 'success' ? 'default' : log.status === 'error' ? 'destructive' : 'secondary'}
                          className="text-xs"
                        >
                          {log.status}
                        </Badge>
                      </div>
                      <div className="text-gray-300 pl-4">
                        {log.output}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Command History */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="h-5 w-5 mr-2" />
                Command History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Command</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Bench</TableHead>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Result</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockHistory.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.command}</TableCell>
                      <TableCell>{item.user}</TableCell>
                      <TableCell>{item.bench}</TableCell>
                      <TableCell>{item.timestamp}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadgeVariant(item.result)}>
                          {item.result}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}