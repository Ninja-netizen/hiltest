import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Shield, Bell, Key, Server } from 'lucide-react';
import { SecurityTab } from './settings/SecurityTab';
import { NotificationsTab } from './settings/NotificationsTab';
import { ApiTokensTab } from './settings/ApiTokensTab';
import { BenchClustersTab } from './settings/BenchClustersTab';

export function Settings() {
  const [mfaEnabled, setMfaEnabled] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [slackNotifications, setSlackNotifications] = useState(false);
  const [teamsNotifications, setTeamsNotifications] = useState(true);

  return (
    <div className="space-y-6">
      <div>
        <h1>Settings</h1>
        <p className="text-gray-600">Manage your account preferences and system configuration</p>
      </div>

      <Tabs defaultValue="security" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="security" className="flex items-center">
            <Shield className="h-4 w-4 mr-2" />
            Security
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center">
            <Bell className="h-4 w-4 mr-2" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="api" className="flex items-center">
            <Key className="h-4 w-4 mr-2" />
            API Tokens
          </TabsTrigger>
          <TabsTrigger value="clusters" className="flex items-center">
            <Server className="h-4 w-4 mr-2" />
            Bench Clusters
          </TabsTrigger>
        </TabsList>

        <TabsContent value="security">
          <SecurityTab mfaEnabled={mfaEnabled} setMfaEnabled={setMfaEnabled} />
        </TabsContent>

        <TabsContent value="notifications">
          <NotificationsTab 
            emailNotifications={emailNotifications}
            slackNotifications={slackNotifications}
            teamsNotifications={teamsNotifications}
            setEmailNotifications={setEmailNotifications}
            setSlackNotifications={setSlackNotifications}
            setTeamsNotifications={setTeamsNotifications}
          />
        </TabsContent>

        <TabsContent value="api">
          <ApiTokensTab />
        </TabsContent>

        <TabsContent value="clusters">
          <BenchClustersTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}