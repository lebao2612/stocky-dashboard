import type {
  Product,
  Transaction,
  MonthlySeries,
} from './types'

export const categories = [
  'Điện thoại',
  'Laptop',
  'Phụ kiện',
  'Âm thanh',
  'Thiết bị mạng',
  'Lưu trữ',
]

export const products: Product[] = [
  { id: 'p01', code: 'SP-1001', name: 'iPhone 15 Pro 256GB', category: 'Điện thoại', stock: 42, reorderLevel: 15, price: 27990000, unit: 'cái' },
  { id: 'p02', code: 'SP-1002', name: 'Samsung Galaxy S24 Ultra', category: 'Điện thoại', stock: 8, reorderLevel: 12, price: 25990000, unit: 'cái' },
  { id: 'p03', code: 'SP-1003', name: 'Xiaomi 14', category: 'Điện thoại', stock: 0, reorderLevel: 10, price: 16990000, unit: 'cái' },
  { id: 'p04', code: 'SP-2001', name: 'MacBook Air M3 13"', category: 'Laptop', stock: 23, reorderLevel: 8, price: 28490000, unit: 'cái' },
  { id: 'p05', code: 'SP-2002', name: 'Dell XPS 15', category: 'Laptop', stock: 5, reorderLevel: 6, price: 41990000, unit: 'cái' },
  { id: 'p06', code: 'SP-2003', name: 'Asus ROG Zephyrus G14', category: 'Laptop', stock: 14, reorderLevel: 5, price: 38990000, unit: 'cái' },
  { id: 'p07', code: 'SP-3001', name: 'Ốp lưng MagSafe', category: 'Phụ kiện', stock: 320, reorderLevel: 100, price: 590000, unit: 'cái' },
  { id: 'p08', code: 'SP-3002', name: 'Cáp USB-C 100W', category: 'Phụ kiện', stock: 18, reorderLevel: 50, price: 290000, unit: 'cái' },
  { id: 'p09', code: 'SP-3003', name: 'Sạc nhanh 65W GaN', category: 'Phụ kiện', stock: 76, reorderLevel: 30, price: 690000, unit: 'cái' },
  { id: 'p10', code: 'SP-4001', name: 'AirPods Pro 2', category: 'Âm thanh', stock: 64, reorderLevel: 20, price: 5990000, unit: 'cái' },
  { id: 'p11', code: 'SP-4002', name: 'Sony WH-1000XM5', category: 'Âm thanh', stock: 11, reorderLevel: 12, price: 8490000, unit: 'cái' },
  { id: 'p12', code: 'SP-4003', name: 'JBL Charge 5', category: 'Âm thanh', stock: 0, reorderLevel: 10, price: 3290000, unit: 'cái' },
  { id: 'p13', code: 'SP-5001', name: 'Router WiFi 6 TP-Link', category: 'Thiết bị mạng', stock: 37, reorderLevel: 15, price: 1890000, unit: 'cái' },
  { id: 'p14', code: 'SP-5002', name: 'Switch 8 cổng Gigabit', category: 'Thiết bị mạng', stock: 9, reorderLevel: 10, price: 990000, unit: 'cái' },
  { id: 'p15', code: 'SP-5003', name: 'Access Point Unifi U6', category: 'Thiết bị mạng', stock: 21, reorderLevel: 8, price: 3490000, unit: 'cái' },
  { id: 'p16', code: 'SP-6001', name: 'SSD Samsung 990 Pro 1TB', category: 'Lưu trữ', stock: 54, reorderLevel: 20, price: 3190000, unit: 'cái' },
  { id: 'p17', code: 'SP-6002', name: 'Ổ cứng WD 4TB', category: 'Lưu trữ', stock: 7, reorderLevel: 10, price: 2490000, unit: 'cái' },
  { id: 'p18', code: 'SP-6003', name: 'USB Sandisk 256GB', category: 'Lưu trữ', stock: 142, reorderLevel: 60, price: 390000, unit: 'cái' },
]

export const transactions: Transaction[] = [
  { id: 't01', date: '2026-06-28', type: 'import', productCode: 'SP-1001', productName: 'iPhone 15 Pro 256GB', quantity: 30, user: 'Nguyễn Văn An' },
  { id: 't02', date: '2026-06-28', type: 'export', productCode: 'SP-4001', productName: 'AirPods Pro 2', quantity: 12, user: 'Trần Thị Bình' },
  { id: 't03', date: '2026-06-27', type: 'export', productCode: 'SP-2001', productName: 'MacBook Air M3 13"', quantity: 5, user: 'Lê Văn Cường' },
  { id: 't04', date: '2026-06-27', type: 'import', productCode: 'SP-6001', productName: 'SSD Samsung 990 Pro 1TB', quantity: 40, user: 'Nguyễn Văn An' },
  { id: 't05', date: '2026-06-26', type: 'export', productCode: 'SP-3001', productName: 'Ốp lưng MagSafe', quantity: 80, user: 'Phạm Thị Dung' },
  { id: 't06', date: '2026-06-26', type: 'import', productCode: 'SP-5001', productName: 'Router WiFi 6 TP-Link', quantity: 25, user: 'Trần Thị Bình' },
  { id: 't07', date: '2026-06-25', type: 'export', productCode: 'SP-1002', productName: 'Samsung Galaxy S24 Ultra', quantity: 7, user: 'Lê Văn Cường' },
  { id: 't08', date: '2026-06-25', type: 'export', productCode: 'SP-4003', productName: 'JBL Charge 5', quantity: 10, user: 'Phạm Thị Dung' },
  { id: 't09', date: '2026-06-24', type: 'import', productCode: 'SP-6003', productName: 'USB Sandisk 256GB', quantity: 100, user: 'Nguyễn Văn An' },
  { id: 't10', date: '2026-06-24', type: 'export', productCode: 'SP-2003', productName: 'Asus ROG Zephyrus G14', quantity: 4, user: 'Trần Thị Bình' },
  { id: 't11', date: '2026-06-23', type: 'import', productCode: 'SP-3003', productName: 'Sạc nhanh 65W GaN', quantity: 50, user: 'Lê Văn Cường' },
  { id: 't12', date: '2026-06-23', type: 'export', productCode: 'SP-1001', productName: 'iPhone 15 Pro 256GB', quantity: 18, user: 'Phạm Thị Dung' },
  { id: 't13', date: '2026-06-22', type: 'export', productCode: 'SP-4002', productName: 'Sony WH-1000XM5', quantity: 6, user: 'Nguyễn Văn An' },
  { id: 't14', date: '2026-06-22', type: 'import', productCode: 'SP-2002', productName: 'Dell XPS 15', quantity: 10, user: 'Trần Thị Bình' },
  { id: 't15', date: '2026-06-21', type: 'export', productCode: 'SP-6001', productName: 'SSD Samsung 990 Pro 1TB', quantity: 22, user: 'Lê Văn Cường' },
  { id: 't16', date: '2026-06-21', type: 'import', productCode: 'SP-5003', productName: 'Access Point Unifi U6', quantity: 15, user: 'Phạm Thị Dung' },
  { id: 't17', date: '2026-06-20', type: 'export', productCode: 'SP-3002', productName: 'Cáp USB-C 100W', quantity: 60, user: 'Nguyễn Văn An' },
  { id: 't18', date: '2026-06-20', type: 'import', productCode: 'SP-4001', productName: 'AirPods Pro 2', quantity: 40, user: 'Trần Thị Bình' },
  { id: 't19', date: '2026-06-19', type: 'export', productCode: 'SP-5002', productName: 'Switch 8 cổng Gigabit', quantity: 8, user: 'Lê Văn Cường' },
  { id: 't20', date: '2026-06-19', type: 'import', productCode: 'SP-1003', productName: 'Xiaomi 14', quantity: 20, user: 'Phạm Thị Dung' },
]

export const monthlySeries: MonthlySeries[] = [
  { month: 'T1', imports: 320, exports: 280, revenue: 1850 },
  { month: 'T2', imports: 410, exports: 360, revenue: 2240 },
  { month: 'T3', imports: 380, exports: 420, revenue: 2680 },
  { month: 'T4', imports: 460, exports: 400, revenue: 2510 },
  { month: 'T5', imports: 520, exports: 480, revenue: 3120 },
  { month: 'T6', imports: 490, exports: 540, revenue: 3480 },
]
