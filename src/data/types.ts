export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock'

export interface Product {
  id: string
  code: string
  name: string
  category: string
  stock: number
  reorderLevel: number
  price: number
  unit: string
}

export type TransactionType = 'import' | 'export'

export interface Transaction {
  id: string
  date: string // ISO date
  type: TransactionType
  productCode: string
  productName: string
  quantity: number
  user: string
}

export interface MonthlySeries {
  month: string
  imports: number
  exports: number
  revenue: number
}

export interface CategoryStock {
  category: string
  totalStock: number
  value: number
}
