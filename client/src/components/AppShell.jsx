import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Bell,
  Calendar,
  ChevronDown,
  Clock3,
  FileBarChart2,
  FileText,
  LayoutGrid,
  LogOut,
  Menu,
  Search,
  Server,
  Sparkles,
  User,
  X,
} from 'lucide-react';

const PATIENT_NAV_ITEMS = [
  { id: 'home', label: 'Trang chủ', icon: LayoutGrid },
  { id: 'results', label: 'Kết quả cận lâm sàng', icon: FileText },
  { id: 'tracking', label: 'Tiến trình mẫu', icon: Clock3 },
  { id: 'appointments', label: 'Lịch hẹn khám', icon: Calendar },
  { id: 'chatbot', label: 'Chatbot AI', icon: Sparkles },
  { id: 'profile', label: 'Hồ sơ bệnh nhân', icon: User },
];

const OPS_NAV_ITEMS = [
  { id: 'ops-overview', label: 'Tổng quan', icon: LayoutGrid },
  { id: 'ops-tracking', label: 'Tiến trình mẫu', icon: Clock3 },
  { id: 'ops-alerts', label: 'Cảnh báo rủi ro', icon: AlertTriangle },
  { id: 'ops-orders', label: 'Danh sách chỉ định', icon: FileText },
  { id: 'ops-systems', label: 'Kết nối hệ thống', icon: Server },
  { id: 'ops-reports', label: 'Báo cáo vận hành', icon: FileBarChart2 },
];

export default function AppShell({
  mode = 'patient', // 'patient' | 'operations'
  activeRoute,
  onNavigate,
  patient,
  globalSearch,
  onGlobalSearchChange,
  onGlobalSearchSubmit,
  onSwitchMode,
  onOpenPriceCatalog,
  onOpenGuide,
  onLogout,
  backendOnline,
  children,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const isOps = mode === 'operations';
  const navItems = isOps ? OPS_NAV_ITEMS : PATIENT_NAV_ITEMS;

  // Map sub-routes like 'result-detail', 'dicom', 'report' to 'results' highlight in sidebar
  const normalizedRoute = ['result-detail', 'dicom', 'report'].includes(activeRoute)
    ? 'results'
    : activeRoute;

  const handleNavClick = (id) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F6F9FC] text-[#172B45] flex flex-col">
      {/* Thanh ứng dụng web */}
      <header className="no-print sticky top-0 z-30 h-[68px] bg-white border-b border-[#DEE8F2] px-4 lg:px-6 flex items-center justify-between gap-4">
        {/* Left: Hamburger + Hospital Logo + Portal Name */}
        <div className="flex items-center gap-3 lg:gap-8 min-w-0">
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-[8px] border border-[#DEE8F2] text-[#667A91] hover:text-[#172B45]"
              aria-label="Mở menu"
            >
              <Menu className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleNavClick(isOps ? 'ops-overview' : 'home')}
              className="flex items-center gap-2.5 text-left"
            >
              <div className="w-[34px] h-[34px] rounded-[9px] bg-[#0066CC] text-white flex items-center justify-center text-[18px] font-semibold leading-none shrink-0">
                +
              </div>
              <div>
                <p className="text-[11px] font-semibold text-[#0066CC] leading-tight">
                  BỆNH VIỆN AN TÂM
                </p>
                <p className="text-[9px] text-[#667A91] leading-tight mt-0.5">
                  {isOps ? 'Cận lâm sàng · Operations' : 'Cổng thông tin cận lâm sàng'}
                </p>
              </div>
            </button>
          </div>

          <div className="hidden md:block">
            {isOps ? (
              <p className="text-[14px] font-semibold text-[#172B45]">
                Trung tâm điều hành cận lâm sàng
              </p>
            ) : (
              <>
                <p className="text-[12px] font-semibold text-[#172B45] leading-tight">
                  Cổng thông tin bệnh nhân
                </p>
                <p className="text-[10px] text-[#667A91] leading-tight mt-0.5">
                  Tra cứu · Kết quả · Chăm sóc
                </p>
              </>
            )}
          </div>
        </div>

        {/* Center/Right */}
        <div className="flex items-center gap-3 flex-1 justify-end">
          {isOps ? (
            <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8F7ED] text-[#1A995C] text-[11px] font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#1A995C]" />
              <span>Hệ thống ổn định</span>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onGlobalSearchSubmit?.(globalSearch);
              }}
              className="hidden sm:flex items-center gap-2 bg-[#F6F9FC] border border-[#DEE8F2] focus-within:border-[#0066CC] rounded-[9px] h-[38px] px-3 w-full max-w-[330px] transition"
            >
              <Search className="w-4 h-4 text-[#667A91] shrink-0" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => onGlobalSearchChange?.(e.target.value)}
                placeholder="Tìm hồ sơ, phiếu kết quả…"
                className="w-full bg-transparent text-[11px] text-[#172B45] placeholder:text-[#667A91] outline-none"
              />
            </form>
          )}

          {/* Notification bell */}
          {!isOps && (
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((prev) => !prev);
                  setProfileOpen(false);
                }}
                className="w-[38px] h-[38px] rounded-[9px] bg-white border border-[#DEE8F2] hover:border-[#0066CC]/50 flex items-center justify-center text-[#0066CC] relative transition"
                aria-label="Thông báo"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[#00A896]" />
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-[300px] bg-white border border-[#DEE8F2] rounded-[12px] shadow-lg p-3 z-50">
                  <div className="flex items-center justify-between pb-2 border-b border-[#DEE8F2]">
                    <span className="text-[12px] font-semibold text-[#172B45]">Thông báo y tế</span>
                    <span className="text-[10px] font-semibold text-[#0066CC]">
                      {backendOnline ? 'Online LIS' : 'Đồng bộ tự động'}
                    </span>
                  </div>
                  <div className="divide-y divide-[#DEE8F2] text-[11px] mt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        onNavigate('tracking');
                      }}
                      className="w-full text-left py-2.5 hover:bg-[#F6F9FC] rounded-[6px] px-1.5"
                    >
                      <p className="font-semibold text-[#172B45]">Mẫu {patient.latestOrder.id} đang phân tích</p>
                      <p className="text-[#667A91] text-[10px] mt-0.5">Cập nhật lúc 10:42 · Bước 3/5</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        onNavigate('result-detail');
                      }}
                      className="w-full text-left py-2.5 hover:bg-[#F6F9FC] rounded-[6px] px-1.5"
                    >
                      <p className="font-semibold text-[#BF780A]">Lưu ý chỉ số HbA1c 6.4%</p>
                      <p className="text-[#667A91] text-[10px] mt-0.5">Nhấn để xem chi tiết & Chatbot AI</p>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Profile dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setProfileOpen((prev) => !prev);
                setNotifOpen(false);
              }}
              className="flex items-center gap-2.5 pl-1 pr-2 py-1 rounded-[10px] hover:bg-[#F6F9FC] transition text-left"
            >
              <div className="w-8 h-8 rounded-full bg-[#E8F5FF] text-[#0066CC] flex items-center justify-center text-[11px] font-semibold shrink-0">
                {isOps ? 'NH' : patient.initials}
              </div>
              <div className="hidden sm:block">
                <p className="text-[11px] font-semibold text-[#172B45] leading-tight">
                  {isOps ? 'Nguyễn Hải · Quản trị' : patient.fullName}
                </p>
                <p className="text-[10px] text-[#667A91] leading-tight mt-0.5 inline-flex items-center gap-1">
                  <span>{isOps ? 'Cập nhật cuối 10:42' : patient.patientId}</span>
                  <ChevronDown className="w-3 h-3" />
                </p>
              </div>
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-[236px] bg-white border border-[#DEE8F2] rounded-[12px] shadow-lg p-1.5 z-50 text-[11px]">
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    onSwitchMode(isOps ? 'patient' : 'operations');
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-[8px] font-semibold text-[#0066CC] hover:bg-[#E8F5FF] text-left"
                >
                  <Activity className="w-3.5 h-3.5" />
                  <span>{isOps ? 'Về Cổng thông tin bệnh nhân' : 'Dashboard Điều hành & Vận hành'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    onOpenPriceCatalog?.();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-[8px] text-[#172B45] hover:bg-[#F6F9FC] text-left"
                >
                  <FileText className="w-3.5 h-3.5 text-[#667A91]" />
                  <span>Bảng giá xét nghiệm BHYT</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    onOpenGuide?.();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-[8px] text-[#172B45] hover:bg-[#F6F9FC] text-left"
                >
                  <Clock3 className="w-3.5 h-3.5 text-[#667A91]" />
                  <span>Hướng dẫn chuẩn bị mẫu</span>
                </button>
                <div className="my-1 border-t border-[#DEE8F2]" />
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    onLogout();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-[8px] text-[#C73838] font-semibold hover:bg-[#FFEBEB] text-left"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Đăng xuất (Màn hình OTP)</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Workspace */}
      <div className="flex-1 flex min-h-0">
        {/* Desktop Sidebar */}
        <aside className="no-print hidden lg:flex w-[230px] shrink-0 bg-white border-r border-[#DEE8F2] flex-col justify-between px-4 py-5">
          <div>
            {/* Sidebar header */}
            <div className="flex items-center gap-2.5 pb-4 mb-3 border-b border-[#DEE8F2]/60">
              <div className="w-[30px] h-[30px] rounded-[8px] bg-[#0066CC] text-white flex items-center justify-center text-[17px] font-semibold leading-none shrink-0">
                +
              </div>
              <div>
                <p className="text-[10px] font-semibold text-[#172B45] leading-tight">
                  {isOps ? 'CỔNG CẬN LÂM SÀNG' : 'KHU VỰC CÁ NHÂN'}
                </p>
                <p className="text-[9px] text-[#667A91] leading-tight mt-0.5">
                  {isOps ? 'Điều phối & giám sát' : 'Hồ sơ và kết quả'}
                </p>
              </div>
            </div>

            <p className="text-[9px] font-semibold text-[#667A91] tracking-wider px-2 mb-2">
              {isOps ? 'TỔNG QUAN' : 'MENU CHÍNH'}
            </p>

            <nav className="space-y-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = normalizedRoute === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-[8px] text-[11px] transition text-left ${
                      active
                        ? 'bg-[#E8F5FF] text-[#0066CC] font-semibold'
                        : 'bg-white text-[#172B45] hover:bg-[#F6F9FC] font-normal'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        active ? 'text-[#0066CC]' : 'text-[#667A91]'
                      }`}
                    />
                    <span className="leading-snug">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {!isOps ? (
              <div className="mt-3 bg-[#E5F7F2] rounded-[9px] px-3 py-3">
                <p className="text-[11px] font-semibold text-[#00A896]">Cần hỗ trợ?</p>
                <p className="text-[10px] text-[#172B45] mt-1">Hotline 1900 1234 · 24/7</p>
              </div>
            ) : (
              <div className="mt-4 pt-3 border-t border-[#DEE8F2]">
                <button
                  type="button"
                  onClick={() => onSwitchMode('patient')}
                  className="w-full px-3 py-2 rounded-[8px] border border-[#DEE8F2] text-[11px] font-semibold text-[#0066CC] hover:bg-[#E8F5FF] transition"
                >
                  ‹ Về cổng bệnh nhân
                </button>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[#DEE8F2] space-y-2">
            {!isOps && (
              <button
                type="button"
                onClick={() => onSwitchMode('operations')}
                className="w-full px-3 py-2 rounded-[8px] bg-[#F6F9FC] hover:bg-[#E8F5FF] border border-[#DEE8F2] text-[10px] font-semibold text-[#0066CC] transition text-left flex items-center justify-between"
              >
                <span>Điều hành vận hành</span>
                <span>→</span>
              </button>
            )}
            <p className="text-[9px] text-[#667A91] px-1">
              {backendOnline ? '● Kết nối API Server' : '● Chế độ dữ liệu đồng bộ'}
            </p>
          </div>
        </aside>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-[#172B45]/40"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="relative w-[250px] bg-white h-full p-4 flex flex-col justify-between z-10 shadow-xl">
              <div>
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#DEE8F2]">
                  <span className="text-[12px] font-semibold text-[#0066CC]">
                    BỆNH VIỆN AN TÂM
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1 text-[#667A91]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <nav className="space-y-1">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const active = normalizedRoute === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleNavClick(item.id)}
                        className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-[8px] text-[12px] text-left ${
                          active
                            ? 'bg-[#E8F5FF] text-[#0066CC] font-semibold'
                            : 'text-[#172B45] hover:bg-[#F6F9FC]'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSwitchMode(isOps ? 'patient' : 'operations');
                }}
                className="w-full px-3 py-2.5 rounded-[8px] bg-[#E8F5FF] text-[#0066CC] text-[11px] font-semibold"
              >
                {isOps ? 'Về Cổng bệnh nhân' : 'Mở Dashboard Vận hành'}
              </button>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 bg-[#F6F9FC] p-4 sm:p-6 lg:p-7 overflow-y-auto">
          <div className="max-w-[1160px] mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
