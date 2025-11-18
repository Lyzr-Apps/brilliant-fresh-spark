'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface VerificationResult {
  verification_status: 'verified' | 'failed' | 'manual_review_required'
  customer_id: string
  extracted_data: {
    full_name: string
    date_of_birth: string
    document_number: string
    document_type: string
    issuing_country: string
    expiration_date: string
  }
  biometric_validation: {
    status: string
    confidence: number
    spoofing_detected: boolean
  }
  cross_reference_check: {
    name_match: boolean
    dob_match: boolean
    document_valid: boolean
  }
  flags: string[]
}

export default function IdentityVerifier() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<VerificationResult | null>(null)
  const [formData, setFormData] = useState({
    customer_id: '',
    full_name: '',
    date_of_birth: '',
    document_type: 'passport',
    document_image_url: '',
    document_number: '',
    biometric_data: ''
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
          message: `Please verify the identity of this customer. Here is their information: Customer ID: ${formData.customer_id}, Full Name: ${formData.full_name}, Date of Birth: ${formData.date_of_birth}, Document Type: ${formData.document_type}, Document Number: ${formData.document_number}, Document Image URL: ${formData.document_image_url}, Biometric Data: ${formData.biometric_data}`,
          agent_id: '691c09b58909926a9de5dcdd'
        })
      })

      const data = await response.json()
      if (data.success && data.response) {
        setResult(data.response)
      } else {
        console.error('Verification failed')
      }
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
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
            <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
            <Input
              type="date"
              value={formData.date_of_birth}
              onChange={(e) => handleInputChange('date_of_birth', e.target.value)}
              disabled={loading}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Document Type</label>
            <Select value={formData.document_type} onValueChange={(value) => handleInputChange('document_type', value)} disabled={loading}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="passport">Passport</SelectItem>
                <SelectItem value="driver_license">Driver License</SelectItem>
                <SelectItem value="national_id">National ID</SelectItem>
                <SelectItem value="visa">Visa</SelectItem>
              </SelectContent>
            </Select>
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
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Document Image URL</label>
            <Input
              placeholder="https://example.com/passport.jpg"
              value={formData.document_image_url}
              onChange={(e) => handleInputChange('document_image_url', e.target.value)}
              disabled={loading}
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Biometric Data</label>
          <Input
            placeholder="Facial recognition or fingerprint data"
            value={formData.biometric_data}
            onChange={(e) => handleInputChange('biometric_data', e.target.value)}
            disabled={loading}
          />
        </div>
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Verifying Identity...
            </>
          ) : (
            'Verify Identity'
          )}
        </Button>
      </form>

      {result && (
        <Card className="border-2 border-gray-200">
          <CardContent className="pt-6 space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Verification Result</h3>
                <Badge className={result.verification_status === 'verified' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                  {result.verification_status}
                </Badge>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Extracted Document Data</h4>
                <div className="bg-gray-50 rounded-lg p-3 space-y-2 text-sm">
                  <p><span className="text-gray-600">Name:</span> {result.extracted_data.full_name}</p>
                  <p><span className="text-gray-600">DOB:</span> {result.extracted_data.date_of_birth}</p>
                  <p><span className="text-gray-600">Document #:</span> {result.extracted_data.document_number}</p>
                  <p><span className="text-gray-600">Type:</span> {result.extracted_data.document_type}</p>
                  <p><span className="text-gray-600">Country:</span> {result.extracted_data.issuing_country}</p>
                  <p><span className="text-gray-600">Expires:</span> {result.extracted_data.expiration_date}</p>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Biometric Validation</h4>
                <div className="bg-gray-50 rounded-lg p-3 space-y-2 text-sm">
                  <p><span className="text-gray-600">Status:</span> <Badge className="ml-2 bg-green-100 text-green-800">{result.biometric_validation.status}</Badge></p>
                  <p><span className="text-gray-600">Confidence:</span> {(result.biometric_validation.confidence * 100).toFixed(1)}%</p>
                  <p><span className="text-gray-600">Spoofing Detected:</span> {result.biometric_validation.spoofing_detected ? 'Yes' : 'No'}</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Cross-Reference Check</h4>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-gray-50 rounded-lg p-3 text-center">
                  <p className="text-xs text-gray-600 mb-1">Name Match</p>
                  {result.cross_reference_check.name_match ? (
                    <CheckCircle className="w-6 h-6 text-green-600 mx-auto" />
                  ) : (
                    <AlertCircle className="w-6 h-6 text-red-600 mx-auto" />
                  )}
                </div>
                <div className="bg-gray-50 rounded-lg p-3 text-center">
                  <p className="text-xs text-gray-600 mb-1">DOB Match</p>
                  {result.cross_reference_check.dob_match ? (
                    <CheckCircle className="w-6 h-6 text-green-600 mx-auto" />
                  ) : (
                    <AlertCircle className="w-6 h-6 text-red-600 mx-auto" />
                  )}
                </div>
                <div className="bg-gray-50 rounded-lg p-3 text-center">
                  <p className="text-xs text-gray-600 mb-1">Document Valid</p>
                  {result.cross_reference_check.document_valid ? (
                    <CheckCircle className="w-6 h-6 text-green-600 mx-auto" />
                  ) : (
                    <AlertCircle className="w-6 h-6 text-red-600 mx-auto" />
                  )}
                </div>
              </div>
            </div>

            {result.flags.length > 0 && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <p className="font-semibold text-yellow-900 mb-2">Flags Detected</p>
                <ul className="space-y-1">
                  {result.flags.map((flag, idx) => (
                    <li key={idx} className="text-sm text-yellow-800">• {flag}</li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
