'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { BarChart3, Users, AlertCircle, CheckCircle, Clock } from 'lucide-react'

interface ComplianceRecord {
  id: string
  name: string
  status: 'approved' | 'conditional_approval' | 'rejected' | 'manual_review'
  riskScore: number
  timestamp: string
}

export default function Dashboard() {
  const [records, setRecords] = useState<ComplianceRecord[]>([])
  const [stats, setStats] = useState({
    total: 0,
    approved: 0,
    flagged: 0,
    pending: 0
  })

  useEffect(() => {
    const stored = localStorage.getItem('kycRecords')
    if (stored) {
      const parsedRecords = JSON.parse(stored)
      setRecords(parsedRecords)
      updateStats(parsedRecords)
    }
  }, [])

  const updateStats = (records: ComplianceRecord[]) => {
    setStats({
      total: records.length,
      approved: records.filter(r => r.status === 'approved').length,
      flagged: records.filter(r => r.status === 'rejected').length,
      pending: records.filter(r => r.status === 'manual_review').length
    })
  }

  const getRiskColor = (score: number) => {
    if (score < 0.3) return 'text-green-600'
    if (score < 0.6) return 'text-yellow-600'
    return 'text-red-600'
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

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-600" />
              Total Customers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              Approved
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.approved}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600" />
              Flagged
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.flagged}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
              <Clock className="w-4 h-4 text-yellow-600" />
              Pending Review
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Records */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Compliance Records</CardTitle>
          <CardDescription>Latest customer verification results</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {records.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-gray-500">
                <Users className="w-12 h-12 mb-3 opacity-50" />
                <p>No compliance records yet</p>
                <p className="text-sm">Process customers through the workflow to see results here</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Customer</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Risk Score</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {records.map((record) => (
                      <tr key={record.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4 text-gray-900 font-medium">{record.name}</td>
                        <td className="py-3 px-4">
                          <Badge className={getStatusColor(record.status)}>
                            {record.status.replace(/_/g, ' ')}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`font-semibold ${getRiskColor(record.riskScore)}`}>
                            {(record.riskScore * 100).toFixed(0)}%
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-500">
                          {new Date(record.timestamp).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Workflow Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Compliance Workflow Steps</CardTitle>
          <CardDescription>Sequential processing stages for customer verification</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              { step: 1, title: 'Identity Verification', description: 'Biometric & OCR validation' },
              { step: 2, title: 'Sanctions Screening', description: 'Global watchlist check' },
              { step: 3, title: 'Risk Assessment', description: 'Risk scoring & analysis' },
              { step: 4, title: 'Perpetual Monitoring', description: 'Real-time pKYC monitoring' },
              { step: 5, title: 'Status Updates', description: 'Compliance alerts & reports' }
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
                  <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-sm mb-2">
                    {item.step}
                  </div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-1">{item.title}</h3>
                  <p className="text-xs text-gray-600">{item.description}</p>
                </div>
                {idx < 4 && (
                  <div className="hidden md:block absolute -right-2 top-1/2 transform -translate-y-1/2 text-gray-400">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
