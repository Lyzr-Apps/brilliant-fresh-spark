'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, AlertCircle, Clock, Zap, Users, Shield, BarChart3, Monitor } from 'lucide-react'
import IdentityVerifier from './components/IdentityVerifier'
import SanctionsScreener from './components/SanctionsScreener'
import RiskAssessor from './components/RiskAssessor'
import PerpetualMonitor from './components/PerpetualMonitor'
import StatusUpdater from './components/StatusUpdater'
import Dashboard from './components/Dashboard'

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">KYC Compliance Agent</h1>
                <p className="text-sm text-gray-600">Real-time customer compliance verification & monitoring</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 bg-white p-2 border border-gray-200">
            <TabsTrigger value="dashboard" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="identity" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span className="hidden sm:inline">Identity</span>
            </TabsTrigger>
            <TabsTrigger value="sanctions" className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Sanctions</span>
            </TabsTrigger>
            <TabsTrigger value="risk" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              <span className="hidden sm:inline">Risk</span>
            </TabsTrigger>
            <TabsTrigger value="monitoring" className="flex items-center gap-2">
              <Monitor className="w-4 h-4" />
              <span className="hidden sm:inline">Monitor</span>
            </TabsTrigger>
            <TabsTrigger value="status" className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Status</span>
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard">
            <Dashboard />
          </TabsContent>

          {/* Identity Verification Tab */}
          <TabsContent value="identity">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  Identity Verification
                </CardTitle>
                <CardDescription>
                  Validate customer identity through biometric checks and OCR document extraction
                </CardDescription>
              </CardHeader>
              <CardContent>
                <IdentityVerifier />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Sanctions Screening Tab */}
          <TabsContent value="sanctions">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-amber-600" />
                  Sanctions Screening
                </CardTitle>
                <CardDescription>
                  Screen against global watchlists and sanctions databases
                </CardDescription>
              </CardHeader>
              <CardContent>
                <SanctionsScreener />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Risk Assessment Tab */}
          <TabsContent value="risk">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-red-600" />
                  Risk Assessment
                </CardTitle>
                <CardDescription>
                  Assign risk scores based on transaction patterns and regulatory criteria
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RiskAssessor />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Perpetual Monitoring Tab */}
          <TabsContent value="monitoring">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Monitor className="w-5 h-5 text-green-600" />
                  Perpetual Monitoring
                </CardTitle>
                <CardDescription>
                  Real-time monitoring (pKYC) to detect emerging risks and regulatory changes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <PerpetualMonitor />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Status Update Tab */}
          <TabsContent value="status">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  Status & Alerts
                </CardTitle>
                <CardDescription>
                  Update compliance status and send real-time alerts
                </CardDescription>
              </CardHeader>
              <CardContent>
                <StatusUpdater />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Features Overview */}
      <section className="max-w-7xl mx-auto px-4 py-12 mt-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Workflow Benefits</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <Card>
            <CardContent className="pt-6">
              <Zap className="w-8 h-8 text-yellow-500 mb-3" />
              <h3 className="font-semibold text-gray-900 mb-1">Faster Onboarding</h3>
              <p className="text-sm text-gray-600">Days to minutes for identity verification</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <AlertCircle className="w-8 h-8 text-red-500 mb-3" />
              <h3 className="font-semibold text-gray-900 mb-1">Real-Time Alerts</h3>
              <p className="text-sm text-gray-600">Instant notifications on high-risk customers</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <CheckCircle className="w-8 h-8 text-green-500 mb-3" />
              <h3 className="font-semibold text-gray-900 mb-1">Lower Manual Work</h3>
              <p className="text-sm text-gray-600">OCR and AI eliminate repetitive tasks</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <Monitor className="w-8 h-8 text-blue-500 mb-3" />
              <h3 className="font-semibold text-gray-900 mb-1">Continuous Compliance</h3>
              <p className="text-sm text-gray-600">Perpetual monitoring ensures adherence</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <Shield className="w-8 h-8 text-purple-500 mb-3" />
              <h3 className="font-semibold text-gray-900 mb-1">Improved Accuracy</h3>
              <p className="text-sm text-gray-600">AI-driven scoring reduces false positives</p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
