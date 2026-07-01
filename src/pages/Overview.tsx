import { Package, Wallet, AlertTriangle, ArrowLeftRight, ArrowDownToLine, ArrowUpFromLine } from 'lucide-react'
import { PageHeader, KpiCard, ChartCard, Card } from '../components/ui'
import { ImportExportLineChart, CategoryBarChart, CategoryDoughnutChart } from '../components/Charts'
import { useStore } from '../lib/store'
import { transactions, monthlySeries } from '../data/mockData'
import { formatCompactVND, formatNumber, getStatus, formatDate } from '../lib/format'

export default function Overview() {
  const { products } = useStore()

  const totalProducts = products.length
  const inventoryValue = products.reduce((s, p) => s + p.stock * p.price, 0)
  const lowStock = products.filter((p) => getStatus(p) !== 'in_stock').length
  const thisMonth = monthlySeries[monthlySeries.length - 1]
  const monthMoves = thisMonth.imports + thisMonth.exports

  const recent = transactions.slice(0, 6)

  return (
    <div>
      <PageHeader title="Tổng quan" subtitle="Tình hình kho hàng cập nhật theo thời gian thực (demo)." />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Tổng sản phẩm" value={formatNumber(totalProducts)} icon={Package} tint="bg-brand-50 text-brand-600" trend="+3 sản phẩm mới" trendUp />
        <KpiCard label="Giá trị tồn kho" value={formatCompactVND(inventoryValue)} icon={Wallet} tint="bg-indigo-50 text-indigo-600" trend="+12,4% so với tháng trước" trendUp />
        <KpiCard label="Sắp / hết hàng" value={formatNumber(lowStock)} icon={AlertTriangle} tint="bg-amber-50 text-amber-600" trend="Cần nhập thêm" />
        <KpiCard label="Nhập + Xuất tháng" value={formatNumber(monthMoves)} icon={ArrowLeftRight} tint="bg-cyan-50 text-cyan-600" trend="+8,1% so với tháng trước" trendUp />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ChartCard title="Nhập / Xuất kho theo tháng" className="lg:col-span-2">
          <ImportExportLineChart />
        </ChartCard>
        <ChartCard title="Tỷ trọng tồn kho theo danh mục">
          <CategoryDoughnutChart />
        </ChartCard>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ChartCard title="Tồn kho theo danh mục" className="lg:col-span-2">
          <CategoryBarChart />
        </ChartCard>

        <Card>
          <h3 className="mb-4 text-sm font-semibold text-slate-700">Hoạt động gần đây</h3>
          <ul className="space-y-3">
            {recent.map((t) => {
              const isImport = t.type === 'import'
              return (
                <li key={t.id} className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      isImport ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                    }`}
                  >
                    {isImport ? <ArrowDownToLine className="h-4 w-4" /> : <ArrowUpFromLine className="h-4 w-4" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-slate-800">{t.productName}</p>
                    <p className="text-xs text-slate-500">
                      {isImport ? 'Nhập' : 'Xuất'} {formatNumber(t.quantity)} · {t.user}
                    </p>
                  </div>
                  <span className="whitespace-nowrap text-xs text-slate-400">{formatDate(t.date)}</span>
                </li>
              )
            })}
          </ul>
        </Card>
      </div>
    </div>
  )
}
