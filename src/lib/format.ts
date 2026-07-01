import type { Product, StockStatus } from '../data/types'

export function formatVND(value: number): string {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('vi-VN').format(value)
}

export function formatCompactVND(value: number): string {
  if (value >= 1_000_000_000) return (value / 1_000_000_000).toFixed(1).replace('.0', '') + ' tỷ'
  if (value >= 1_000_000) return (value / 1_000_000).toFixed(1).replace('.0', '') + ' tr'
  return formatNumber(value) + ' đ'
}

export function formatDate(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

export function getStatus(p: Product): StockStatus {
  if (p.stock <= 0) return 'out_of_stock'
  if (p.stock <= p.reorderLevel) return 'low_stock'
  return 'in_stock'
}

export const statusLabel: Record<StockStatus, string> = {
  in_stock: 'Còn hàng',
  low_stock: 'Sắp hết',
  out_of_stock: 'Hết hàng',
}

export const statusClass: Record<StockStatus, string> = {
  in_stock: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
  low_stock: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
  out_of_stock: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200',
}
