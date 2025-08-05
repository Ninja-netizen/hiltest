import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Checkbox } from '../ui/checkbox';
import { Server, Plus, Edit, Trash2 } from 'lucide-react';
import { mockClusters, availableBenches, type BenchCluster } from './constants';

export function BenchClustersTab() {
  const [clusters] = useState<BenchCluster[]>(mockClusters);
  const [isClusterDialogOpen, setIsClusterDialogOpen] = useState(false);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <Server className="h-5 w-5 mr-2" />
            Bench Group Manager
          </CardTitle>
          <Dialog open={isClusterDialogOpen} onOpenChange={setIsClusterDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-hil-green hover:bg-hil-green/90">
                <Plus className="h-4 w-4 mr-2" />
                Add Cluster
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Bench Cluster</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Cluster Name</Label>
                  <Input placeholder="Enter cluster name" />
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea placeholder="Describe the purpose of this cluster" />
                </div>
                <div className="space-y-2">
                  <Label>Select Benches</Label>
                  <div className="space-y-2">
                    {availableBenches.map((bench) => (
                      <div key={bench} className="flex items-center space-x-2">
                        <Checkbox id={bench} />
                        <Label htmlFor={bench}>{bench}</Label>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex justify-end space-x-2 pt-4">
                  <Button variant="outline" onClick={() => setIsClusterDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button className="bg-hil-green hover:bg-hil-green/90">
                    Create Cluster
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {clusters.map((cluster) => (
            <div key={cluster.id} className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium">{cluster.name}</h4>
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-3">{cluster.description}</p>
              <div className="flex flex-wrap gap-2 mb-2">
                {cluster.benches.map((bench) => (
                  <Badge key={bench} variant="secondary">
                    {bench}
                  </Badge>
                ))}
              </div>
              <p className="text-xs text-gray-500">Created: {cluster.created}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}