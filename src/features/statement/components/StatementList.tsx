import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faFileArrowDown,
  faFileCircleXmark,
  faSpinner,
} from '@fortawesome/free-solid-svg-icons'
import { statementService } from '../services/statement.service'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { Spinner } from '@/shared/components/ui/Spinner'
import { formatDate } from '@/shared/lib/utils'
import { useToast } from '@/shared/hooks/useToast'
import { useState } from 'react'
import type { StatementResponse } from '../types/statement.types'

const MONTHS = [
  'January', 'February', 'March', 'April',
  'May', 'June', 'July', 'August',
  'September', 'October', 'November', 'December',
]

interface StatementListProps {
  statements: StatementResponse[]
  isLoading: boolean
}

export function StatementList({ statements, isLoading }: StatementListProps) {
  const toast = useToast()
  const [downloading, setDownloading] = useState<string | null>(null)

  const handleDownload = async (statement: StatementResponse) => {
    const key = `${statement.year}-${statement.month}`
    setDownloading(key)
    try {
      const blob = await statementService.downloadStatement(
        statement.year,
        statement.month
      )
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `statement-${statement.year}-${String(statement.month).padStart(2, '0')}.pdf`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
      toast.success('Statement downloaded')
    } catch {
      toast.error('Failed to download statement')
    } finally {
      setDownloading(null)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Spinner size="lg" />
      </div>
    )
  }

  if (!statements.length) {
    return (
      <EmptyState
        icon={faFileCircleXmark}
        title="No statements yet"
        description="Monthly statements are generated on the 1st of each month. Check back after your first full month."
      />
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-100">
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Period
            </th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Generated
            </th>
            <th className="text-right py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Download
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {statements.map((s) => {
            const key = `${s.year}-${s.month}`
            const isDownloading = downloading === key
            return (
              <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                <td className="py-3.5 px-4 font-medium text-slate-800">
                  {MONTHS[s.month - 1]} {s.year}
                </td>
                <td className="py-3.5 px-4 text-slate-500">
                  {formatDate(s.generatedAt)}
                </td>
                <td className="py-3.5 px-4 text-right">
                  <button
                    onClick={() => handleDownload(s)}
                    disabled={isDownloading}
                    className="inline-flex items-center gap-1.5 text-brand-600 hover:text-brand-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <FontAwesomeIcon
                      icon={isDownloading ? faSpinner : faFileArrowDown}
                      className={`w-4 h-4 ${isDownloading ? 'animate-spin' : ''}`}
                    />
                    {isDownloading ? 'Downloading...' : 'Download PDF'}
                  </button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}