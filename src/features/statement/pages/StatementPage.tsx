import { StatementList } from '../components/StatementList'
import { useStatements } from '../hooks/useStatements'

export default function StatementPage() {
  const { data: statements, isLoading } = useStatements()

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-100">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="text-base font-semibold text-slate-800">
            Monthly statements
          </h3>
          <p className="text-sm text-slate-500 mt-0.5">
            Download your monthly transaction statements as PDF
          </p>
        </div>
        <StatementList
          statements={statements ?? []}
          isLoading={isLoading}
        />
      </div>
    </div>
  )
}