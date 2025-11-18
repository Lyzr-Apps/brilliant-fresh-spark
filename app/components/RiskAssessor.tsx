'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Loader2 } from 'lucide-react'
import { Textarea } from '@/components/ui/textarea'

interface RiskBreakdown {
  geographical_risk: {
    score: number
    factors: string[]
    description: string
  }
  transaction_risk: {
    score: number
    factors: string[]
    description: string
  }
  regulatory_risk: {
    score: number
    factors: string[]
    description: string
  }
  behavioral_risk: {
    score: number
    factors: string[]
    description: string
  }
}

interface RiskResult {
  customer_id: string
  overall_risk_score: number
  risk_rating: 'low' | 'medium' | 'high' | 'critical'
  risk_breakdown: RiskBreakdown
  risk_factors: string[]
  recommended_action: string
  monitoring_level: string
}

export default function RiskAssessor() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<RiskResult | null>(null)
  const [formData, setFormData] = useState({
    customer_id: '',
    full_name: '',
    country_of_residence: '',
    nationality: '',
    business_type: '',
    account_age_days: '',
    verification_status: 'verified',
    transaction_history: ''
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
      const transactionHistory = formData.transaction_history
        ? `Recent transactions: ${formData.transaction_history}`
        : 'No transaction history provided'

      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Please assess the risk profile for this customer. Customer ID: ${formData.customer_id}, Full Name: ${formData.full_name}, Country of Residence: ${formData.country_of_residence}, Nationality: ${formData.nationality}, Business Type: ${formData.business_type}, Account Age (days): ${formData.account_age_days}, Verification Status: ${formData.verification_status}, ${transactionHistory}`,
          agent_id: '691c09d2731731d9a93a7e9f'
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

  const getRiskColor = (score: number) => {
    if (score < 0.3) return 'bg-green-100 text-green-800'
    if (score < 0.6) return 'bg-yellow-100 text-yellow-800'
    return 'bg-red-100 text-red-800'
  }

  const getRiskLabel = (rating: string) => {
    const colors: Record<string, string> = {
      low: 'bg-green-100 text-green-800',
      medium: 'bg-yellow-100 text-yellow-800',
      high: 'bg-orange-100 text-orange-800',
      critical: 'bg-red-100 text-red-800'
    }
    return colors[rating] || 'bg-gray-100 text-gray-800'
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
            <label className="block text-sm font-medium text-gray-700 mb-1">Country of Residence</label>
            <Input
              placeholder="US"
              value={formData.country_of_residence}
              onChange={(e) => handleInputChange('country_of_residence', e.target.value)}
              disabled={loading}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nationality</label>
            <Input
              placeholder="US"
              value={formData.nationality}
              onChange={(e) => handleInputChange('nationality', e.target.value)}
              disabled={loading}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Business Type</label>
            <Input
              placeholder="import_export"
              value={formData.business_type}
              onChange={(e) => handleInputChange('business_type', e.target.value)}
              disabled={loading}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Account Age (Days)</label>
            <Input
              type="number"
              placeholder="5"
              value={formData.account_age_days}
              onChange={(e) => handleInputChange('account_age_days', e.target.value)}
              disabled={loading}
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Transaction History (Optional)</label>
          <Textarea
            placeholder="Enter transaction details, e.g., amount: 50000, destination: offshore_account"
            value={formData.transaction_history}
            onChange={(e) => handleInputChange('transaction_history', e.target.value)}
            disabled={loading}
            rows={3}
          />
        </div>
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Assessing Risk...
            </>
          ) : (
            'Assess Risk'
          )}
        </Button>
      </form>

      {result && (
        <Card className="border-2 border-gray-200">
          <CardContent className="pt-6 space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Risk Assessment</h3>
                <Badge className={getRiskLabel(result.risk_rating)}>
                  {result.risk_rating.toUpperCase()}
                </Badge>
              </div>
              <div className="flex items-end gap-3">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Overall Risk Score</p>
                  <p className="text-4xl font-bold text-gray-900">{(result.overall_risk_score * 100).toFixed(0)}</p>
                </div>
                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all ${getRiskColor(result.overall_risk_score).replace('text', 'bg')}`}
                    style={{ width: `${result.overall_risk_score * 100}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-900">Geographical Risk</h4>
                  <span className="font-bold text-lg text-gray-900">{(result.risk_breakdown.geographical_risk.score * 100).toFixed(0)}</span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{result.risk_breakdown.geographical_risk.description}</p>
                <div className="space-y-1">
                  {result.risk_breakdown.geographical_risk.factors.map((factor, idx) => (
                    <p key={idx} className="text-xs text-gray-600">• {factor}</p>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-900">Transaction Risk</h4>
                  <span className="font-bold text-lg text-gray-900">{(result.risk_breakdown.transaction_risk.score * 100).toFixed(0)}</span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{result.risk_breakdown.transaction_risk.description}</p>
                <div className="space-y-1">
                  {result.risk_breakdown.transaction_risk.factors.map((factor, idx) => (
                    <p key={idx} className="text-xs text-gray-600">• {factor}</p>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-900">Regulatory Risk</h4>
                  <span className="font-bold text-lg text-gray-900">{(result.risk_breakdown.regulatory_risk.score * 100).toFixed(0)}</span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{result.risk_breakdown.regulatory_risk.description}</p>
                <div className="space-y-1">
                  {result.risk_breakdown.regulatory_risk.factors.map((factor, idx) => (
                    <p key={idx} className="text-xs text-gray-600">• {factor}</p>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-900">Behavioral Risk</h4>
                  <span className="font-bold text-lg text-gray-900">{(result.risk_breakdown.behavioral_risk.score * 100).toFixed(0)}</span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{result.risk_breakdown.behavioral_risk.description}</p>
                <div className="space-y-1">
                  {result.risk_breakdown.behavioral_risk.factors.map((factor, idx) => (
                    <p key={idx} className="text-xs text-gray-600">• {factor}</p>
                  ))}
                </div>
              </div>
            </div>

            {result.risk_factors.length > 0 && (
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <p className="font-semibold text-orange-900 mb-2">Identified Risk Factors</p>
                <div className="flex flex-wrap gap-2">
                  {result.risk_factors.map((factor, idx) => (
                    <Badge key={idx} className="bg-orange-100 text-orange-800">
                      {factor.replace(/_/g, ' ')}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="font-semibold text-blue-900 mb-1">Recommended Action</p>
              <p className="text-sm text-blue-800 mb-2">{result.recommended_action.replace(/_/g, ' ')}</p>
              <p className="text-sm text-blue-700">Monitoring Level: <span className="font-semibold">{result.monitoring_level}</span></p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
