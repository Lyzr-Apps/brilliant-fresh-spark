'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Loader2, AlertCircle } from 'lucide-react'
import { Textarea } from '@/components/ui/textarea'

interface MonitoringResult {
  customer_id: string
  monitoring_status: 'normal' | 'alert' | 'critical'
  previous_risk_score: number
  updated_risk_score: number
  risk_change: 'stable' | 'increased' | 'decreased'
  monitoring_findings: {
    activity_changes: {
      status: string
      details: string
      risk_level: string
    }
    regulatory_updates: {
      status: string
      details: string
      risk_level: string
    }
    emerging_risks: {
      status: string
      indicators: string[]
      risk_level: string
    }
  }
  alerts_triggered: string[]
  recommended_action: string
  escalation_level: string
  next_monitoring_date: string
}

export default function PerpetualMonitor() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<MonitoringResult | null>(null)
  const [formData, setFormData] = useState({
    customer_id: '',
    full_name: '',
    current_risk_score: '',
    last_assessment_date: '',
    monitoring_period_days: '30',
    recent_transactions: '',
    regulatory_changes: ''
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.customer_id || !formData.full_name) {
      alert('Please fill in required fields')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Please monitor this customer for perpetual KYC compliance. Customer ID: ${formData.customer_id}, Full Name: ${formData.full_name}, Current Risk Score: ${formData.current_risk_score}, Last Assessment Date: ${formData.last_assessment_date}, Monitoring Period (days): ${formData.monitoring_period_days}, Recent Transactions: ${formData.recent_transactions || 'None provided'}, Regulatory Changes: ${formData.regulatory_changes || 'None provided'}`,
          agent_id: '691c09dd8909926a9de5dcde'
        })
      })

      const data = await response.json()
      if (data.success && data.response) {
        setResult(data.response)
      }
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    if (status === 'normal') return 'bg-green-100 text-green-800'
    if (status === 'alert') return 'bg-yellow-100 text-yellow-800'
    return 'bg-red-100 text-red-800'
  }

  const getRiskChangeColor = (change: string) => {
    if (change === 'stable') return 'text-gray-600'
    if (change === 'increased') return 'text-red-600'
    return 'text-green-600'
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Customer ID</label>
            <Input
              placeholder="CUST_12345"
              value={formData.customer_id}
              onChange={(e) => handleInputChange('customer_id', e.target.value)}
              disabled={loading}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <Input
              placeholder="John Doe"
              value={formData.full_name}
              onChange={(e) => handleInputChange('full_name', e.target.value)}
              disabled={loading}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Current Risk Score</label>
            <Input
              type="number"
              step="0.01"
              min="0"
              max="1"
              placeholder="0.72"
              value={formData.current_risk_score}
              onChange={(e) => handleInputChange('current_risk_score', e.target.value)}
              disabled={loading}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Last Assessment Date</label>
            <Input
              type="date"
              value={formData.last_assessment_date}
              onChange={(e) => handleInputChange('last_assessment_date', e.target.value)}
              disabled={loading}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Monitoring Period (Days)</label>
            <Input
              type="number"
              placeholder="30"
              value={formData.monitoring_period_days}
              onChange={(e) => handleInputChange('monitoring_period_days', e.target.value)}
              disabled={loading}
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Recent Transactions</label>
          <Textarea
            placeholder="Enter recent transaction details, e.g., amount: 100000, destination: high_risk_country"
            value={formData.recent_transactions}
            onChange={(e) => handleInputChange('recent_transactions', e.target.value)}
            disabled={loading}
            rows={3}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Regulatory Changes (Optional)</label>
          <Textarea
            placeholder="Enter any regulatory changes or updates, e.g., new_sanctions_list_entry"
            value={formData.regulatory_changes}
            onChange={(e) => handleInputChange('regulatory_changes', e.target.value)}
            disabled={loading}
            rows={2}
          />
        </div>
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Monitoring Customer...
            </>
          ) : (
            'Run Perpetual Monitoring (pKYC)'
          )}
        </Button>
      </form>

      {result && (
        <Card className="border-2 border-gray-200">
          <CardContent className="pt-6 space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Monitoring Results</h3>
                <Badge className={getStatusColor(result.monitoring_status)}>
                  {result.monitoring_status.toUpperCase()}
                </Badge>
              </div>
              <p className="text-sm text-gray-600">
                Escalation Level: <span className="font-semibold">{result.escalation_level}</span>
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-600 mb-1">Previous Risk Score</p>
                <p className="text-2xl font-bold text-gray-900">{(result.previous_risk_score * 100).toFixed(0)}</p>
              </div>
              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-xs text-gray-600 mb-1">Updated Risk Score</p>
                <p className="text-2xl font-bold text-blue-600">{(result.updated_risk_score * 100).toFixed(0)}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-600 mb-1">Risk Change</p>
                <p className={`text-2xl font-bold ${getRiskChangeColor(result.risk_change)}`}>
                  {result.risk_change}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-blue-600" />
                  Activity Changes
                </h4>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-sm font-medium text-gray-900 mb-1">{result.monitoring_findings.activity_changes.status}</p>
                  <p className="text-sm text-gray-700">{result.monitoring_findings.activity_changes.details}</p>
                  <Badge className="mt-2 bg-blue-100 text-blue-800">{result.monitoring_findings.activity_changes.risk_level}</Badge>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-orange-600" />
                  Regulatory Updates
                </h4>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-sm font-medium text-gray-900 mb-1">{result.monitoring_findings.regulatory_updates.status}</p>
                  <p className="text-sm text-gray-700">{result.monitoring_findings.regulatory_updates.details}</p>
                  <Badge className="mt-2 bg-orange-100 text-orange-800">{result.monitoring_findings.regulatory_updates.risk_level}</Badge>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600" />
                  Emerging Risks
                </h4>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-sm font-medium text-gray-900 mb-2">{result.monitoring_findings.emerging_risks.status}</p>
                  {result.monitoring_findings.emerging_risks.indicators.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-2">
                      {result.monitoring_findings.emerging_risks.indicators.map((indicator, idx) => (
                        <Badge key={idx} className="bg-red-100 text-red-800">{indicator.replace(/_/g, ' ')}</Badge>
                      ))}
                    </div>
                  )}
                  <Badge className="bg-red-100 text-red-800">{result.monitoring_findings.emerging_risks.risk_level}</Badge>
                </div>
              </div>
            </div>

            {result.alerts_triggered.length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="font-semibold text-red-900 mb-2">Alerts Triggered</p>
                <div className="space-y-1">
                  {result.alerts_triggered.map((alert, idx) => (
                    <p key={idx} className="text-sm text-red-800 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4" />
                      {alert.replace(/_/g, ' ')}
                    </p>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="font-semibold text-yellow-900 mb-1">Recommended Action</p>
              <p className="text-sm text-yellow-800">{result.recommended_action.replace(/_/g, ' ')}</p>
              <p className="text-xs text-yellow-700 mt-2">Next Monitoring: {new Date(result.next_monitoring_date).toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
