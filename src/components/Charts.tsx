import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { Line, Bar, Doughnut } from 'react-chartjs-2'
import { monthlySeries, products, categories } from '../data/mockData'
import { getStatus } from '../lib/format'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
)

const palette = ['#10b981', '#6366f1', '#f59e0b', '#ef4444', '#06b6d4', '#8b5cf6']

const baseOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { labels: { font: { family: 'Inter' }, usePointStyle: true, boxWidth: 8 } },
  },
} as const

export function RevenueLineChart() {
  const data = {
    labels: monthlySeries.map((m) => m.month),
    datasets: [
      {
        label: 'Doanh thu (triệu đ)',
        data: monthlySeries.map((m) => m.revenue),
        borderColor: '#10b981',
        backgroundColor: 'rgba(16,185,129,0.12)',
        fill: true,
        tension: 0.4,
        pointRadius: 3,
      },
    ],
  }
  return <Line options={baseOptions} data={data} />
}

export function ImportExportLineChart() {
  const data = {
    labels: monthlySeries.map((m) => m.month),
    datasets: [
      {
        label: 'Nhập kho',
        data: monthlySeries.map((m) => m.imports),
        borderColor: '#6366f1',
        backgroundColor: 'rgba(99,102,241,0.12)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Xuất kho',
        data: monthlySeries.map((m) => m.exports),
        borderColor: '#f59e0b',
        backgroundColor: 'rgba(245,158,11,0.12)',
        fill: true,
        tension: 0.4,
      },
    ],
  }
  return <Line options={baseOptions} data={data} />
}

function stockByCategory() {
  return categories.map((c) =>
    products.filter((p) => p.category === c).reduce((s, p) => s + p.stock, 0),
  )
}

export function CategoryBarChart() {
  const data = {
    labels: categories,
    datasets: [
      {
        label: 'Tồn kho (đơn vị)',
        data: stockByCategory(),
        backgroundColor: palette,
        borderRadius: 6,
      },
    ],
  }
  return <Bar options={{ ...baseOptions, plugins: { legend: { display: false } } }} data={data} />
}

export function CategoryDoughnutChart() {
  const data = {
    labels: categories,
    datasets: [
      {
        data: stockByCategory(),
        backgroundColor: palette,
        borderWidth: 2,
        borderColor: '#fff',
      },
    ],
  }
  return (
    <Doughnut
      options={{ ...baseOptions, cutout: '62%', plugins: { legend: { position: 'right' as const } } }}
      data={data}
    />
  )
}

export function StatusBarChart() {
  const counts = { in_stock: 0, low_stock: 0, out_of_stock: 0 }
  products.forEach((p) => {
    counts[getStatus(p)]++
  })
  const data = {
    labels: ['Còn hàng', 'Sắp hết', 'Hết hàng'],
    datasets: [
      {
        label: 'Số sản phẩm',
        data: [counts.in_stock, counts.low_stock, counts.out_of_stock],
        backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
        borderRadius: 6,
      },
    ],
  }
  return <Bar options={{ ...baseOptions, plugins: { legend: { display: false } } }} data={data} />
}
