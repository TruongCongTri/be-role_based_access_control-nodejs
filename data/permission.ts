export const categories = [
  { name: "Hóa đơn", description: "Invoice-related actions", order: 1 },
  { name: "Chuyển khoản", description: "Bank transfer actions", order: 2 },
  { name: "Dịch vụ", description: "Service management actions", order: 3 },
  { name: "Nhóm hàng", description: "Item/shipment group actions", order: 4 },
  { name: "Cặp xe", description: "Vehicle pairing", order: 5 },
  { name: "Kho", description: "Warehouse operations", order: 6 },
  { name: "Vận tải", description: "Transport operations", order: 7 },
  { name: "Kế toán", description: "Accounting", order: 8 },
  { name: "Người dùng", description: "User management", order: 9 },
  { name: "Quản trị", description: "Admin/system", order: 10 },
  { name: "Pháp chế", description: "Legal/compliance", order: 11 },
  { name: "IT", description: "IT/technical", order: 12 },
  { name: "Khách hàng", description: "Customer self-service", order: 13 },
];

export const permissions = [
  // --- Hóa đơn (Invoice) ---
  {
    name: "Quyền xem hóa đơn",
    description: "View invoices",
    category: "Hóa đơn",
  },
  {
    name: "Quyền xóa hóa đơn",
    description: "Delete invoices",
    category: "Hóa đơn",
  },
  {
    name: "Quyền tạo/chỉnh sửa hóa đơn",
    description: "Create or edit invoices",
    category: "Hóa đơn",
  },
  { name: "Ghi nhận nợ", description: "Record debts", category: "Hóa đơn" },

  // --- Chuyển khoản (Bank Transfer) ---
  {
    name: "Quyền xem chuyển khoản",
    description: "View bank transfers",
    category: "Chuyển khoản",
  },
  {
    name: "Quyền hoàn tiền chuyển khoản",
    description: "Refund bank transfers",
    category: "Chuyển khoản",
  },
  {
    name: "Quyền xóa chuyển khoản",
    description: "Delete bank transfers",
    category: "Chuyển khoản",
  },
  {
    name: "Quyền chỉnh sửa hoàn tiền chuyển khoản",
    description: "Edit transfer refunds",
    category: "Chuyển khoản",
  },

  // --- Dịch vụ (Service) ---
  {
    name: "Quyền xem dịch vụ",
    description: "View services",
    category: "Dịch vụ",
  },
  {
    name: "Quyền xác nhận đủ điều kiện thanh toán",
    description: "Confirm payment eligibility",
    category: "Dịch vụ",
  },
  {
    name: "Quyền hoàn thành dịch vụ",
    description: "Mark service as complete",
    category: "Dịch vụ",
  },
  {
    name: "Quyền xóa dịch vụ",
    description: "Delete services",
    category: "Dịch vụ",
  },
  {
    name: "Quyền tạo dịch vụ bổ sung",
    description: "Create supplementary services",
    category: "Dịch vụ",
  },
  {
    name: "Quyền đẩy sang ô tô đồ",
    description: "Dispatch to vehicle",
    category: "Dịch vụ",
  },

  // --- Nhóm hàng (Item/Shipment Group) ---
  {
    name: "Quyền xem nhóm hàng",
    description: "View item groups",
    category: "Nhóm hàng",
  },
  {
    name: "Quyền tạo nhóm hàng",
    description: "Create item groups",
    category: "Nhóm hàng",
  },
  {
    name: "Quyền xóa nhóm hàng",
    description: "Delete item groups",
    category: "Nhóm hàng",
  },
  {
    name: "Quyền sửa nhóm hàng",
    description: "Edit item groups",
    category: "Nhóm hàng",
  },

  // --- Cặp xe (Vehicle Pairing) ---
  {
    name: "Quyền xem cặp xe",
    description: "View vehicle pairings",
    category: "Cặp xe",
  },
  {
    name: "Quyền được phân tổ",
    description: "Assign to teams",
    category: "Cặp xe",
  },
  {
    name: "Quyền được vào giá",
    description: "Access pricing",
    category: "Cặp xe",
  },

  // --- Kho (Warehouse) ---
  { name: "Quyền xem kho", description: "View warehouse", category: "Kho" },
  {
    name: "Quyền nhập kho",
    description: "Receive goods into warehouse",
    category: "Kho",
  },
  {
    name: "Quyền xuất kho",
    description: "Dispatch goods from warehouse",
    category: "Kho",
  },
  {
    name: "Quyền kiểm kê kho",
    description: "Audit warehouse inventory",
    category: "Kho",
  },

  // --- Vận tải (Transport) ---
  {
    name: "Quyền xem phương tiện",
    description: "View vehicles",
    category: "Vận tải",
  },
  {
    name: "Quyền phân công lái xe",
    description: "Assign drivers",
    category: "Vận tải",
  },
  {
    name: "Quyền xác nhận giao hàng",
    description: "Confirm delivery",
    category: "Vận tải",
  },
  {
    name: "Quyền xem lịch trình xe",
    description: "View vehicle schedules",
    category: "Vận tải",
  },

  // --- Kế toán (Accounting) ---
  {
    name: "Quyền xem báo cáo tài chính",
    description: "View financial reports",
    category: "Kế toán",
  },
  {
    name: "Quyền xuất hóa đơn",
    description: "Issue invoices",
    category: "Kế toán",
  },
  {
    name: "Quyền chỉnh sửa công nợ",
    description: "Edit debts",
    category: "Kế toán",
  },

  // --- Người dùng (User Management) ---
  {
    name: "Quyền xem người dùng",
    description: "View users",
    category: "Người dùng",
  },
  {
    name: "Quyền tạo người dùng",
    description: "Create users",
    category: "Người dùng",
  },
  {
    name: "Quyền sửa người dùng",
    description: "Edit users",
    category: "Người dùng",
  },
  {
    name: "Quyền phân quyền người dùng",
    description: "Assign user roles/permissions",
    category: "Người dùng",
  },
  {
    name: "Quyền xóa người dùng",
    description: "Delete users",
    category: "Người dùng",
  },

  // --- Quản trị (Admin/System) ---
  {
    name: "Quyền sao lưu dữ liệu",
    description: "Backup system data",
    category: "Quản trị",
  },
  {
    name: "Quyền khôi phục dữ liệu",
    description: "Restore system data",
    category: "Quản trị",
  },
  {
    name: "Quyền truy cập hệ thống",
    description: "System access",
    category: "Quản trị",
  },
  {
    name: "Quyền thay đổi cấu hình",
    description: "Change system configuration",
    category: "Quản trị",
  },

  // --- Pháp chế (Legal/Compliance) ---
  {
    name: "Quyền xem hợp đồng",
    description: "View contracts",
    category: "Pháp chế",
  },
  {
    name: "Quyền tạo hợp đồng",
    description: "Create contracts",
    category: "Pháp chế",
  },
  {
    name: "Quyền phê duyệt hợp đồng",
    description: "Approve contracts",
    category: "Pháp chế",
  },

  // --- IT ---
  {
    name: "Quyền truy cập hỗ trợ kỹ thuật",
    description: "Access IT support dashboard",
    category: "IT",
  },
  {
    name: "Quyền xem log hệ thống",
    description: "View system logs",
    category: "IT",
  },

  // --- Khách hàng (Customer Self-Service) ---
  {
    name: "Quyền xem trạng thái giao dịch",
    description: "View own transaction status",
    category: "Khách hàng",
  },
  {
    name: "Quyền tải hóa đơn",
    description: "Download own invoices",
    category: "Khách hàng",
  },
];
