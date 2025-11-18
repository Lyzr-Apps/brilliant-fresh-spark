'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Loader2, CheckCircle, AlertCircle, Mail } from 'lucide-react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface Alert {
  alert_id: string
  alert_type: string
  severity: 'info' | 'warning' | 'critical'
  message: string
  action_required: string
}

interface StatusResult {
  customer_id: string
  compliance_status: 'approved' | 'conditional_approval' | 'rejected' | 'manual_review'
  compliance_decision: string
  risk_summary: {
    overall_risk_score: number
    risk_rating: string
    key_risk_factors: string[]
  }
  assessment_summary: {
    identity_verification: string
    sanctions_screening: string
    risk_assessment: string
    monitoring_status: string
  }
  alerts_generated: Alert[]
  alerts_sent: boolean
  recipients: string[]
  escalation_level: string
  recommended_actions: string[]
  next_review_date: string
  monitoring_frequency: string
}

export default function StatusUpdater() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<StatusResult | null>(null)
  const [formData, setFormData] = useState({
    customer_id: '',
    full_name: '',
    identity_verification_status: 'verified',
    sanctions_screening_status: 'clear',
    risk_score: '',
    risk_rating: 'medium',
    compliance_team_email: 'compliance@company.com',
    escalation_level: 'normal',
    monitoring_alerts: ''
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
          message: `Please update the compliance status and send alerts for this customer. Customer ID: ${formData.customer_id}, Full Name: ${formData.full_name}, Identity Verification Status: ${formData.identity_verification_status}, Sanctions Screening Status: ${formData.sanctions_screening_status}, Risk Score: ${formData.risk_score}, Risk Rating: ${formData.risk_rating}, Escalation Level: ${formData.escalation_level}, Compliance Team Email: ${formData.compliance_team_email}, Monitoring Alerts: ${formData.monitoring_alerts || 'None'}`,
          agent_id: '691c09ef499310d238fb0b63'
        })
      })

      const data = await response.json()
      if (data.success && data.response) {
        setResult(data.response)
        // Save to local storage
        const record = {
          id: formData.customer_id,
          name: formData.full_name,
          status: data.response.compliance_status,
          riskScore: data.response.risk_summary.overall_risk_score,
          timestamp: new Date().toISOString()
        }
        const existing = localStorage.getItem('kycRecords')
        const records = existing ? JSON.parse(existing) : []
        const filtered = records.filter((r: any) => r.id !== formData.customer_id)
        localStorage.setItem('kycRecords', JSON.stringify([record, ...filtered]))
      }
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800'
      case 'conditional_approval':
        return 'bg-yellow-100 text-yellow-800'
      case 'rejected':
        return 'bg-red-100 text-red-800'
      case 'manual_review':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 text-red-800'
      case 'warning':
        return 'bg-yellow-100 text-yellow-800'
      case 'info':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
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
            <label className="block text-sm font-medium text-gray-700 mb-1">Identity Verification</label>
            <Select value={formData.identity_verification_status} onValueChange={(value) => handleInputChange('identity_verification_status', value)} disabled={loading}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="verified">Verified</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Sanctions Screening</label>
            <Select value={formData.sanctions_screening_status} onValueChange={(value) => handleInputChange('sanctions_screening_status', value)} disabled={loading}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="clear">Clear</SelectItem>
                <SelectItem value="match_found">Match Found</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Risk Score (0-1)</label>
            <Input
              type="number"
              step="0.01"
              min="0"
              max="1"
              placeholder="0.45"
              value={formData.risk_score}
              onChange={(e) => handleInputChange('risk_score', e.target.value)}
              disabled={loading}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Risk Rating</label>
            <Select value={formData.risk_rating} onValueChange={(value) => handleInputChange('risk_rating', value)} disabled={loading}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Escalation Level</label>
            <Select value={formData.escalation_level} onValueChange={(value) => handleInputChange('escalation_level', value)} disabled={loading}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="normal">Normal</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Compliance Team Email</label>
            <Input
              type="email"
              placeholder="compliance@company.com"
              value={formData.compliance_team_email}
              onChange={(e) => handleInputChange('compliance_team_email', e.target.value)}
              disabled={loading}
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Monitoring Alerts (Optional)</label>
          <Input
            placeholder="e.g., ALERT_SANCTIONS_MATCH, ALERT_UNUSUAL_ACTIVITY"
            value={formData.monitoring_alerts}
            onChange={(e) => handleInputChange('monitoring_alerts', e.target.value)}
            disabled={loading}
          />
        </div>
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Updating Status & Sending Alerts...
            </>
          ) : (
            'Update Compliance Status'
          )}
        </Button>
      </form>

      {result && (
        <Card className="border-2 border-gray-200">
          <CardContent className="pt-6 space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Compliance Status Update</h3>
                <Badge className={getStatusColor(result.compliance_status)}>
                  {result.compliance_status.replace(/_/g, ' ')}
                </Badge>
              </div>
              <p className="text-sm text-gray-600">Decision: {result.compliance_decision}</p>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Risk Summary</h4>
              <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Overall Risk Score</span>
                  <span className="font-bold text-gray-900">{(result.risk_summary.overall_risk_score * 100).toFixed(0)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Risk Rating</span>
                  <Badge className="bg-orange-100 text-orange-800">{result.risk_summary.risk_rating}</Badge>
                </div>
              </div>
              {result.risk_summary.key_risk_factors.length > 0 && (
                <div className="mt-3">
                  <p className="text-sm font-medium text-gray-900 mb-2">Key Risk Factors</p>
                  <div className="flex flex-wrap gap-2">
                    {result.risk_summary.key_risk_factors.map((factor, idx) => (
                      <Badge key={idx} variant="outline">{factor.replace(/_/g, ' ')}</Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Assessment Summary</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="bg-gray-50 rounded-lg p-3 text-center">
                  <p className="text-xs text-gray-600 mb-1">Identity</p>
                  <Badge className="bg-green-100 text-green-800 text-xs">{result.assessment_summary.identity_verification}</Badge>
                </div>
                <div className="bg-gray-50 rounded-lg p-3 text-center">
                  <p className="text-xs text-gray-600 mb-1">Sanctions</p>
                  <Badge className="bg-blue-100 text-blue-800 text-xs">{result.assessment_summary.sanctions_screening}</Badge>
                </div>
                <div className="bg-gray-50 rounded-lg p-3 text-center">
                  <p className="text-xs text-gray-600 mb-1">Risk</p>
                  <Badge className="bg-orange-100 text-orange-800 text-xs">{result.assessment_summary.risk_assessment}</Badge>
                </div>
                <div className="bg-gray-50 rounded-lg p-3 text-center">
                  <p className="text-xs text-gray-600 mb-1">Monitoring</p>
                  <Badge className="bg-purple-100 text-purple-800 text-xs">{result.assessment_summary.monitoring_status}</Badge>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-2 mb-3">
                <Mail className="w-5 h-5 text-blue-600 mt-0.5" />
                <div className="flex-1">
                  <p className="font-semibold text-blue-900">Alerts Sent</p>
                  <p className="text-sm text-blue-800">
                    {result.alerts_sent ? `Sent to ${result.recipients.join(', ')}` : 'Not sent'}
                  </p>
                </div>
              </div>
            </div>

            {result.alerts_generated.length > 0 && (
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Generated Alerts</h4>
                <div className="space-y-2">
                  {result.alerts_generated.map((alert, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-lg p-3 border-l-4 border-red-500">
                      <div className="flex justify-between items-start mb-1">
                        <div>
                          <p className="font-semibold text-gray-900 text-sm">{alert.alert_type.replace(/_/g, ' ')}</p>
                          <p className="text-sm text-gray-600">{alert.message}</p>
                        </div>
                        <Badge className={getSeverityColor(alert.severity)}>{alert.severity}</Badge>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">Action: {alert.action_required.replace(/_/g, ' ')}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {result.recommended_actions.length > 0 && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="font-semibold text-yellow-900 mb-2">Recommended Actions</p>
                <ul className="space-y-1">
                  {result.recommended_actions.map((action, idx) => (
                    <li key={idx} className="text-sm text-yellow-800 flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      {action}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-600 mb-1">Escalation Level</p>
                <p className="font-semibold text-gray-900">{result.escalation_level}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-600 mb-1">Monitoring Frequency</p>
                <p className="font-semibold text-gray-900">{result.monitoring_frequency}</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-600 mb-1">Next Review Date</p>
              <p className="font-semibold text-gray-900">{new Date(result.next_review_date).toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
