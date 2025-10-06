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
  Share2,
  Save,
  DollarSign,
  Clock,
  Settings
} from 'lucide-react';
import { mockSettings } from '@/lib/data/mock-data';

export default function ReferralSettingsPage() {
  const [settings, setSettings] = useState(mockSettings);

  const handleSave = () => {
    console.log('Saving referral settings:', settings);
  };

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
            <h1 className="text-3xl font-bold text-gray-900">Referral Settings</h1>
            <p className="text-gray-600 mt-1">Configure referral system and commission settings</p>
          </div>
          <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Referral System Settings */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="border-0 shadow-lg">
              <CardHeader>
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
                    onCheckedChange={(checked) => 
                      setSettings(prev => ({
                        ...prev,
                        referralSettings: {
                          ...prev.referralSettings,
                          enabled: checked
                        }
                      }))
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="cookieDuration">Cookie Duration (days)</Label>
                  <Input
                    id="cookieDuration"
                    type="number"
                    value={settings.referralSettings.cookieDuration}
                    onChange={(e) => 
                      setSettings(prev => ({
                        ...prev,
                        referralSettings: {
                          ...prev.referralSettings,
                          cookieDuration: parseInt(e.target.value)
                        }
                      }))
                    }
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="defaultCommission">Default Commission (%)</Label>
                  <Input
                    id="defaultCommission"
                    type="number"
                    value={settings.referralSettings.defaultCommission}
                    onChange={(e) => 
                      setSettings(prev => ({
                        ...prev,
                        referralSettings: {
                          ...prev.referralSettings,
                          defaultCommission: parseInt(e.target.value)
                        }
                      }))
                    }
                    className="mt-1"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="autoApproval">Auto-approve Referrals</Label>
                  <Switch
                    id="autoApproval"
                    checked={settings.referralSettings.autoApproval}
                    onCheckedChange={(checked) => 
                      setSettings(prev => ({
                        ...prev,
                        referralSettings: {
                          ...prev.referralSettings,
                          autoApproval: checked
                        }
                      }))
                    }
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Commission Structure */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <DollarSign className="w-5 h-5 text-green-600" />
                  <span>Commission Structure</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="courseCommission">Course Commission (%)</Label>
                  <Input
                    id="courseCommission"
                    type="number"
                    value="10"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="bundleCommission">Bundle Commission (%)</Label>
                  <Input
                    id="bundleCommission"
                    type="number"
                    value="15"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="merchandiseCommission">Merchandise Commission (%)</Label>
                  <Input
                    id="merchandiseCommission"
                    type="number"
                    value="5"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="minimumPayout">Minimum Payout Amount</Label>
                  <Input
                    id="minimumPayout"
                    type="number"
                    value="50"
                    className="mt-1"
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Advanced Settings */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Settings className="w-5 h-5 text-blue-600" />
                <span>Advanced Settings</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="linkExpiry">Link Expiry (days)</Label>
                  <Input
                    id="linkExpiry"
                    type="number"
                    value="365"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="maxLinksPerUser">Max Links Per User</Label>
                  <Input
                    id="maxLinksPerUser"
                    type="number"
                    value="10"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="payoutFrequency">Payout Frequency</Label>
                  <select
                    id="payoutFrequency"
                    className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                    <option value="quarterly">Quarterly</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="paymentMethod">Payment Method</Label>
                  <select
                    id="paymentMethod"
                    className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="bank_transfer">Bank Transfer</option>
                    <option value="paypal">PayPal</option>
                    <option value="stripe">Stripe</option>
                  </select>
                </div>
              </div>
              
              <div className="mt-6">
                <Label htmlFor="referralTerms">Referral Terms & Conditions</Label>
                <Textarea
                  id="referralTerms"
                  value="By participating in our referral program, you agree to our terms and conditions..."
                  className="mt-1"
                  rows={4}
                />
              </div>

              <div className="mt-6">
                <Label htmlFor="emailTemplate">Referral Email Template</Label>
                <Textarea
                  id="emailTemplate"
                  value="Hi {name}, I thought you might be interested in this course: {course_name}. Use my referral link: {referral_link}"
                  className="mt-1"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </AdminLayout>
  );
}