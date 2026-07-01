import { PageHeader, ChartCard, Card } from '../components/ui'
import { RevenueLineChart, CategoryBarChart, StatusBarChart } from '../components/Charts'
import { useStore } from '../lib/store'
import { monthlySeries, categories } from '../data/mockData'
import { formatCompactVND, formatNumber, getStatus } from '../lib/format'

export default function Reports() {
  const { products } = useStore()

  const totalRevenue = monthlySeries.reduce((s, m) => s + m.revenue, 0)
  const inventoryValue = products.reduce((s, p) => s + p.stock * p.price, 0)
  const totalUnits = products.reduce((s, p) => s + p.stock, 0)
  const outOfStock = products.filter((p) => getStatus(p) === 'out_of_stock').length

  const byCategory = categories
    .map((c) => {
      const items = products.filter((p) => p.category === c)
      return {
        category: c,
        count: items.length,
        units: items.reduce((s, p) => s + p.stock, 0),
        value: items.reduce((s, p) => s + p.stock * p.price, 0),
      }
    })
    .sort((a, b) => b.value - a.value)

  return (
    <div>
      <PageHeader title="Báo cáo" subtitle="Phân tích tổng hợp kho hàng (demo)." />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <p className="text-sm font-medium text-slate-500">Doanh thu 6 tháng</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{formatNumber(totalRevenue)} tr</p>
        </Card>
        <Card>
          <p className="text-sm font-medium text-slate-500">Giá trị tồn kho</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{formatCompactVND(inventoryValue)}</p>
        </Card>
        <Card>
          <p className="text-sm font-medium text-slate-500">Tổng đơn vị tồn</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{formatNumber(totalUnits)}</p>
        </Card>
        <Card>
          <p className="text-sm font-medium text-slate-500">Mặt hàng hết</p>
          <p className="mt-2 text-2xl font-bold text-rose-600">{formatNumber(outOfStock)}</p>
        </Card>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ChartCard title="Doanh thu theo tháng" className="lg:col-span-2">
          <RevenueLineChart />
        </ChartCard>
        <ChartCard title="Trạng thái tồn kho">
          <StatusBarChart />
        </ChartCard>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard title="Tồn kho theo danh mục">
          <CategoryBarChart />
        </ChartCard>

        <Card className="p-0">
          <h3 className="px-5 pb-2 pt-5 text-sm font-semibold text-slate-700">Tổng hợp theo danh mục</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <th className="px-5 py-3">Danh mục</th>
                  <th className="px-5 py-3 text-right">Số SP</th>
                  <th className="px-5 py-3 text-right">Tồn</th>
                  <th className="px-5 py-3 text-right">Giá trị</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {byCategory.map((r) => (
                  <tr key={r.category} className="hover:bg-slate-50">
                    <td className="px-5 py-3 font-medium text-slate-800">{r.category}</td>
                    <td className="px-5 py-3 text-right tabular-nums text-slate-600">{formatNumber(r.count)}</td>
                    <td className="px-5 py-3 text-right tabular-nums text-slate-600">{formatNumber(r.units)}</td>
                    <td className="px-5 py-3 text-right tabular-nums font-medium text-slate-700">{formatCompactVND(r.value)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  )
}
