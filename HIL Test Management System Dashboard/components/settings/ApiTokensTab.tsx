import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Checkbox } from '../ui/checkbox';
import { Key, Plus, Copy, Edit, Trash2 } from 'lucide-react';
import { mockTokens, type ApiToken } from './constants';

export function ApiTokensTab() {
  const [tokens] = useState<ApiToken[]>(mockTokens);
  const [isTokenDialogOpen, setIsTokenDialogOpen] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  const generateNewToken = () => {
    setIsTokenDialogOpen(false);
    alert('New API token generated successfully!');
  };

  const revokeToken = (tokenId: string) => {
    console.log(`Revoking token ${tokenId}`);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <Key className="h-5 w-5 mr-2" />
            API Token Management
          </CardTitle>
          <Dialog open={isTokenDialogOpen} onOpenChange={setIsTokenDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-hil-green hover:bg-hil-green/90">
                <Plus className="h-4 w-4 mr-2" />
                Create New Token
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New API Token</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Token Name</Label>
                  <Input placeholder="Enter a descriptive name" />
                </div>
                <div className="space-y-2">
                  <Label>Expiration Date</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select expiration" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="30d">30 days</SelectItem>
                      <SelectItem value="90d">90 days</SelectItem>
                      <SelectItem value="180d">6 months</SelectItem>
                      <SelectItem value="1y">1 year</SelectItem>
                      <SelectItem value="never">Never expires</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Permissions</Label>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="read" defaultChecked />
                      <Label htmlFor="read">Read access</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="write" />
                      <Label htmlFor="write">Write access</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="admin" />
                      <Label htmlFor="admin">Admin access</Label>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end space-x-2 pt-4">
                  <Button variant="outline" onClick={() => setIsTokenDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button className="bg-hil-green hover:bg-hil-green/90" onClick={generateNewToken}>
                    Generate Token
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Token</TableHead>
              <TableHead>Created</TableHead>
              <TableHead>Expires</TableHead>
              <TableHead>Last Used</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tokens.map((token) => (
              <TableRow key={token.id}>
                <TableCell className="font-medium">{token.name}</TableCell>
                <TableCell>
                  <div className="flex items-center space-x-2">
                    <code className="text-sm bg-gray-100 px-2 py-1 rounded">
                      {token.token}
                    </code>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => copyToClipboard(token.token)}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
                <TableCell>{token.created}</TableCell>
                <TableCell>{token.expires}</TableCell>
                <TableCell>{token.lastUsed}</TableCell>
                <TableCell>
                  <Badge variant={token.status === 'active' ? 'default' : 'destructive'}>
                    {token.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => revokeToken(token.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}