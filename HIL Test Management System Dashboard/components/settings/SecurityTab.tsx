import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Switch } from '../ui/switch';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Shield, QrCode, Copy } from 'lucide-react';

interface SecurityTabProps {
  mfaEnabled: boolean;
  setMfaEnabled: (enabled: boolean) => void;
}

export function SecurityTab({ mfaEnabled, setMfaEnabled }: SecurityTabProps) {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Shield className="h-5 w-5 mr-2" />
            Multi-Factor Authentication
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Enable MFA</Label>
              <p className="text-sm text-gray-600">
                Add an extra layer of security to your account
              </p>
            </div>
            <Switch 
              checked={mfaEnabled} 
              onCheckedChange={setMfaEnabled}
              className="data-[state=checked]:bg-hil-green"
            />
          </div>

          {mfaEnabled && (
            <div className="space-y-4 pt-4 border-t">
              <div className="flex items-center space-x-4">
                <div className="w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center">
                  <QrCode className="h-16 w-16 text-gray-400" />
                </div>
                <div className="flex-1">
                  <h4>Setup Authenticator App</h4>
                  <p className="text-sm text-gray-600 mb-4">
                    Scan this QR code with your authenticator app (Google Authenticator, Authy, etc.)
                  </p>
                  <div className="space-y-2">
                    <Label>Or enter this key manually:</Label>
                    <div className="flex items-center space-x-2">
                      <Input 
                        value="JBSWY3DPEHPK3PXP" 
                        readOnly 
                        className="font-mono text-sm"
                      />
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => copyToClipboard('JBSWY3DPEHPK3PXP')}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Verify Setup</Label>
                <div className="flex items-center space-x-2">
                  <Input placeholder="Enter 6-digit code" className="w-40" />
                  <Button className="bg-hil-green hover:bg-hil-green/90">
                    Verify
                  </Button>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Password</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Current Password</Label>
            <Input type="password" />
          </div>
          <div className="space-y-2">
            <Label>New Password</Label>
            <Input type="password" />
          </div>
          <div className="space-y-2">
            <Label>Confirm New Password</Label>
            <Input type="password" />
          </div>
          <Button className="bg-hil-blue hover:bg-hil-blue/90">
            Update Password
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}