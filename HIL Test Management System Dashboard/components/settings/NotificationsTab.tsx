import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Switch } from '../ui/switch';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Bell, Mail, MessageSquare } from 'lucide-react';

interface NotificationsTabProps {
  emailNotifications: boolean;
  slackNotifications: boolean;
  teamsNotifications: boolean;
  setEmailNotifications: (enabled: boolean) => void;
  setSlackNotifications: (enabled: boolean) => void;
  setTeamsNotifications: (enabled: boolean) => void;
}

export function NotificationsTab({
  emailNotifications,
  slackNotifications,
  teamsNotifications,
  setEmailNotifications,
  setSlackNotifications,
  setTeamsNotifications
}: NotificationsTabProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Bell className="h-5 w-5 mr-2" />
          Notification Preferences
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-gray-500" />
              <div>
                <Label>Email Notifications</Label>
                <p className="text-sm text-gray-600">
                  Receive alerts and updates via email
                </p>
              </div>
            </div>
            <Switch 
              checked={emailNotifications} 
              onCheckedChange={setEmailNotifications}
              className="data-[state=checked]:bg-hil-green"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <MessageSquare className="h-5 w-5 text-gray-500" />
              <div>
                <Label>Slack Notifications</Label>
                <p className="text-sm text-gray-600">
                  Send notifications to Slack workspace
                </p>
              </div>
            </div>
            <Switch 
              checked={slackNotifications} 
              onCheckedChange={setSlackNotifications}
              className="data-[state=checked]:bg-hil-green"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <MessageSquare className="h-5 w-5 text-gray-500" />
              <div>
                <Label>Microsoft Teams</Label>
                <p className="text-sm text-gray-600">
                  Send notifications to Teams channel
                </p>
              </div>
            </div>
            <Switch 
              checked={teamsNotifications} 
              onCheckedChange={setTeamsNotifications}
              className="data-[state=checked]:bg-hil-green"
            />
          </div>
        </div>

        {slackNotifications && (
          <div className="space-y-2 pt-4 border-t">
            <Label>Slack Webhook URL</Label>
            <Input placeholder="https://hooks.slack.com/services/..." />
          </div>
        )}

        {teamsNotifications && (
          <div className="space-y-2 pt-4 border-t">
            <Label>Teams Webhook URL</Label>
            <Input placeholder="https://outlook.office.com/webhook/..." />
          </div>
        )}

        <div className="pt-4">
          <Button className="bg-hil-blue hover:bg-hil-blue/90">
            Save Notification Settings
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}