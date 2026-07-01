import { useMemo, useState } from 'react'
import { ArrowDownToLine, ArrowUpFromLine } from 'lucide-react'
import { PageHeader, Card } from '../components/ui'
import { transactions } from '../data/mockData'
import { formatNumber, formatDate } from '../lib/format'
import type { TransactionType } from '../data/types'

type Filter = 'all' | TransactionType

export default function Transactions() {
  const [filter, setFilter] = useState<Filter>('all')

  const filtered = useMemo(
    () => (filter === 'all' ? transactions : transactions.filter((t) => t.type === filter)),
    [filter],
  )

  const totalImport = transactions.filter((t) => t.type === 'import').reduce((s, t) => s + t.quantity, 0)
  const totalExport = transactions.filter((t) => t.type === 'export').reduce((s, t) => s + t.quantity, 0)

  const tabs: { key: Filter; label: string }[] = [
    { key: 'all', label: 'Tất cả' },
    { key: 'import', label: 'Nhập kho' },
    { key: 'export', label: 'Xuất kho' },
  ]

  return (
    <div>
      <PageHeader title="Nhập / Xuất kho" subtitle="Lịch sử giao dịch kho hàng (demo)." />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <p className="text-sm font-medium text-slate-500">Tổng nhập</p>
          <p className="mt-2 text-2xl font-bold text-emerald-600">{formatNumber(totalImport)}</p>
        </Card>
        <Card>
          <p className="text-sm font-medium text-slate-500">Tổng xuất</p>
          <p className="mt-2 text-2xl font-bold text-amber-600">{formatNumber(totalExport)}</p>
        </Card>
        <Card>
          <p className="text-sm font-medium text-slate-500">Số giao dịch</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{formatNumber(transactions.length)}</p>
        </Card>
      </div>

      <div className="mb-4 inline-flex rounded-xl bg-slate-100 p-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setFilter(t.key)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              filter === t.key ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-5 py-3">Ngày</th>
                <th className="px-5 py-3">Loại</th>
                <th className="px-5 py-3">Sản phẩm</th>
                <th className="px-5 py-3 text-right">Số lượng</th>
                <th className="px-5 py-3">Người thực hiện</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((t) => {
                const isImport = t.type === 'import'
                return (
                  <tr key={t.id} className="hover:bg-slate-50">
                    <td className="whitespace-nowrap px-5 py-3 text-slate-600">{formatDate(t.date)}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                          isImport ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200' : 'bg-amber-50 text-amber-700 ring-1 ring-amber-200'
                        }`}
                      >
                        {isImport ? <ArrowDownToLine className="h-3.5 w-3.5" /> : <ArrowUpFromLine className="h-3.5 w-3.5" />}
                        {isImport ? 'Nhập' : 'Xuất'}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <span className="font-medium text-slate-800">{t.productName}</span>
                      <span className="ml-2 font-mono text-xs text-slate-400">{t.productCode}</span>
                    </td>
                    <td className={`px-5 py-3 text-right font-semibold tabular-nums ${isImport ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {isImport ? '+' : '−'}{formatNumber(t.quantity)}
                    </td>
                    <td className="px-5 py-3 text-slate-600">{t.user}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
