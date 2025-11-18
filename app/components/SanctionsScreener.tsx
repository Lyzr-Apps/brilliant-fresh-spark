'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react'

interface ScreeningResult {
  screening_status: 'clear' | 'match_found' | 'manual_review_required'
  customer_id: string
  watchlists_checked: string[]
  matches_found: number
  match_details: Array<{
    name: string
    watchlist: string
    confidence: number
  }>
  screening_summary: {
    ofac_status: string
    un_status: string
    eu_status: string
    other_lists_status: string
  }
  risk_indicators: string[]
  recommended_action: string
}

export default function SanctionsScreener() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<ScreeningResult | null>(null)
  const [formData, setFormData] = useState({
    customer_id: '',
    full_name: '',
    date_of_birth: '',
    nationality: '',
    country_of_residence: '',
    document_number: '',
    business_name: ''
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
          message: `Please screen this customer against global sanctions watchlists. Customer ID: ${formData.customer_id}, Full Name: ${formData.full_name}, Date of Birth: ${formData.date_of_birth}, Nationality: ${formData.nationality}, Country of Residence: ${formData.country_of_residence}, Document Number: ${formData.document_number}, Business Name: ${formData.business_name}`,
          agent_id: '691c09be499310d238fb0b62'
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
    if (status === 'clear') return 'bg-green-100 text-green-800'
    if (status === 'match_found') return 'bg-red-100 text-red-800'
    return 'bg-yellow-100 text-yellow-800'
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
            <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
            <Input
              type="date"
              value={formData.date_of_birth}
              onChange={(e) => handleInputChange('date_of_birth', e.target.value)}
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
            <label className="block text-sm font-medium text-gray-700 mb-1">Country of Residence</label>
            <Input
              placeholder="US"
              value={formData.country_of_residence}
              onChange={(e) => handleInputChange('country_of_residence', e.target.value)}
              disabled={loading}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Document Number</label>
            <Input
              placeholder="AB123456"
              value={formData.document_number}
              onChange={(e) => handleInputChange('document_number', e.target.value)}
              disabled={loading}
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Business Name (Optional)</label>
            <Input
              placeholder="Business Name"
              value={formData.business_name}
              onChange={(e) => handleInputChange('business_name', e.target.value)}
              disabled={loading}
            />
          </div>
        </div>
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Screening Against Watchlists...
            </>
          ) : (
            'Screen Against Sanctions'
          )}
        </Button>
      </form>

      {result && (
        <Card className="border-2 border-gray-200">
          <CardContent className="pt-6 space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Screening Result</h3>
                <Badge className={getStatusColor(result.screening_status)}>
                  {result.screening_status.replace(/_/g, ' ')}
                </Badge>
              </div>
              <p className="text-sm text-gray-600">
                {result.matches_found === 0 ? 'No matches found on watchlists' : `${result.matches_found} potential match(es) found`}
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-600 mb-1">OFAC Status</p>
                <p className="font-semibold text-gray-900">{result.screening_summary.ofac_status}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-600 mb-1">UN Status</p>
                <p className="font-semibold text-gray-900">{result.screening_summary.un_status}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-600 mb-1">EU Status</p>
                <p className="font-semibold text-gray-900">{result.screening_summary.eu_status}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-600 mb-1">Other Lists</p>
                <p className="font-semibold text-gray-900">{result.screening_summary.other_lists_status}</p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Watchlists Checked</h4>
              <div className="flex flex-wrap gap-2">
                {result.watchlists_checked.map((list, idx) => (
                  <Badge key={idx} variant="outline">{list}</Badge>
                ))}
              </div>
            </div>

            {result.match_details.length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <h4 className="font-semibold text-red-900 mb-3">Match Details</h4>
                <div className="space-y-3">
                  {result.match_details.map((match, idx) => (
                    <div key={idx} className="bg-white rounded p-3 border border-red-100">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-gray-900">{match.name}</p>
                          <p className="text-sm text-gray-600">Source: {match.watchlist}</p>
                        </div>
                        <Badge className="bg-red-100 text-red-800">
                          {(match.confidence * 100).toFixed(0)}% match
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {result.risk_indicators.length > 0 && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <p className="font-semibold text-yellow-900 mb-2">Risk Indicators</p>
                <ul className="space-y-1">
                  {result.risk_indicators.map((indicator, idx) => (
                    <li key={idx} className="text-sm text-yellow-800">• {indicator}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="font-semibold text-blue-900 mb-1">Recommended Action</p>
              <p className="text-sm text-blue-800">{result.recommended_action.replace(/_/g, ' ')}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
