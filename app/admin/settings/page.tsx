'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { AdminLayout } from '@/components/admin/layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { 
  Settings as SettingsIcon,
  Globe,
  Mail,
  Share2,
  CreditCard,
  Save
} from 'lucide-react';
import { mockSettings } from '@/lib/data/mock-data';
import { Settings } from '@/types/admin';

export default function SettingsPage() {
  const [settings, setSettings] = useState<Settings>(mockSettings);

  const handleSave = () => {
    // Save settings logic here
    console.log('Saving settings:', settings);
  };

  const updateSettings = (section: keyof Settings, key: string, value: any) => {
    if (typeof settings[section] === 'object' && settings[section] !== null) {
      setSettings(prev => ({
        ...prev,
        [section]: {
          ...prev[section] as object,
          [key]: value
        }
      }));
    } else {
      setSettings(prev => ({
        ...prev,
        [section]: value
      }));
    }
  };

  const settingsSections = [
    {
      id: 'general',
      title: 'General Settings',
      icon: Globe,
      color: 'bg-blue-600'
    },
    {
      id: 'email',
      title: 'Email Notifications',
      icon: Mail,
      color: 'bg-green-600'
    },
    {
      id: 'referrals',
      title: 'Referral System',
      icon: Share2,
      color: 'bg-purple-600'
    },
    {
      id: 'payments',
      title: 'Payment Settings',
      icon: CreditCard,
      color: 'bg-orange-600'
    }
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
            <p className="text-gray-600 mt-1">Configure your academy's global settings</p>
          </div>
          <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* General Settings */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center space-x-2">
                  <Globe className="w-5 h-5 text-blue-600" />
                  <span>General Settings</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="siteName">Site Name</Label>
                  <Input
                    id="siteName"
                    value={settings.siteName}
                    onChange={(e) => updateSettings('siteName', '', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="siteDescription">Site Description</Label>
                  <Textarea
                    id="siteDescription"
                    value={settings.siteDescription}
                    onChange={(e) => updateSettings('siteDescription', '', e.target.value)}
                    className="mt-1"
                    rows={3}
                  />
                </div>
                <div>
                  <Label htmlFor="siteUrl">Site URL</Label>
                  <Input
                    id="siteUrl"
                    value={settings.siteUrl}
                    onChange={(e) => updateSettings('siteUrl', '', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="adminEmail">Admin Email</Label>
                  <Input
                    id="adminEmail"
                    type="email"
                    value={settings.adminEmail}
                    onChange={(e) => updateSettings('adminEmail', '', e.target.value)}
                    className="mt-1"
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Email Notifications */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center space-x-2">
                  <Mail className="w-5 h-5 text-green-600" />
                  <span>Email Notifications</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.entries(settings.emailNotifications).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between">
                    <Label htmlFor={key} className="capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </Label>
                    <Switch
                      id={key}
                      checked={value}
                      onCheckedChange={(checked) => updateSettings('emailNotifications', key, checked)}
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Referral Settings */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center space-x-2">
                  <Share2 className="w-5 h-5 text-purple-600" />
                  <span>Referral System</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="referralEnabled">Enable Referral System</Label>
                  <Switch
                    id="referralEnabled"
                    checked={settings.referralSettings.enabled}
                    onCheckedChange={(checked) => updateSettings('referralSettings', 'enabled', checked)}
                  />
                </div>
                <div>
                  <Label htmlFor="cookieDuration">Cookie Duration (days)</Label>
                  <Input
                    id="cookieDuration"
                    type="number"
                    value={settings.referralSettings.cookieDuration}
                    onChange={(e) => updateSettings('referralSettings', 'cookieDuration', parseInt(e.target.value))}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="defaultCommission">Default Commission (%)</Label>
                  <Input
                    id="defaultCommission"
                    type="number"
                    value={settings.referralSettings.defaultCommission}
                    onChange={(e) => updateSettings('referralSettings', 'defaultCommission', parseInt(e.target.value))}
                    className="mt-1"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="autoApproval">Auto-approve Referrals</Label>
                  <Switch
                    id="autoApproval"
                    checked={settings.referralSettings.autoApproval}
                    onCheckedChange={(checked) => updateSettings('referralSettings', 'autoApproval', checked)}
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Payment Settings */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center space-x-2">
                  <CreditCard className="w-5 h-5 text-orange-600" />
                  <span>Payment Settings</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="currency">Default Currency</Label>
                  <select
                    id="currency"
                    value={settings.paymentSettings.currency}
                    onChange={(e) => updateSettings('paymentSettings', 'currency', e.target.value)}
                    className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="USD">USD</option>
                    <option value="AED">AED</option>
                    <option value="INR">INR</option>
                    <option value="EUR">EUR</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="taxRate">Tax Rate (%)</Label>
                  <Input
                    id="taxRate"
                    type="number"
                    step="0.1"
                    value={settings.paymentSettings.taxRate}
                    onChange={(e) => updateSettings('paymentSettings', 'taxRate', parseFloat(e.target.value))}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label>Payment Methods</Label>
                  <div className="mt-2 space-y-2">
                    {settings.paymentSettings.paymentMethods.map((method) => (
                      <div key={method} className="flex items-center space-x-2">
                        <Switch
                          id={method}
                          checked={true}
                          onCheckedChange={() => {}} // Handle payment method toggle
                        />
                        <Label htmlFor={method}>{method}</Label>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </AdminLayout>
  );
}