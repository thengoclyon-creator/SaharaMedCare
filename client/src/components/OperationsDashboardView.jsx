import React, { useState } from 'react';
import { ArrowUpRight, Clock } from 'lucide-react';
import { OPERATIONS_DASHBOARD_DATA } from '../data/portalData';

const KPI_STYLE = {
  blue: {
    value: 'text-[#0066CC]',
    iconBg: 'bg-[#E8F5FF] text-[#0066CC]',
  },
  warning: {
    value: 'text-[#BF780A]',
    iconBg: 'bg-[#FFF5D9] text-[#BF780A]',
  },
  danger: {
    value: 'text-[#C73838]',
    iconBg: 'bg-[#FFEBEB] text-[#C73838]',
  },
  success: {
    value: 'text-[#1A995C]',
    iconBg: 'bg-[#E8F7ED] text-[#1A995C]',
  },
};

const QUEUE_STATUS_COLOR = {
  blue: 'text-[#0066CC]',
  warning: 'text-[#BF780A]',
  success: 'text-[#1A995C]',
};

const ALERT_CARD_STYLE = {
  danger: {
    bg: 'bg-[#FFEBEB]',
    label: 'text-[#C73838]',
  },
  warning: {
    bg: 'bg-[#FFF5D9]',
    label: 'text-[#BF780A]',
  },
  success: {
    bg: 'bg-[#E8F7ED]',
    label: 'text-[#1A995C]',
  },
};

export default function OperationsDashboardView({ activeSubRoute, onNavigate, backendOnline }) {
  const data = OPERATIONS_DASHBOARD_DATA;
  const [showAllSamples, setShowAllSamples] = useState(false);

  const visibleSamples =
    activeSubRoute === 'ops-tracking' || activeSubRoute === 'ops-orders' || showAllSamples
      ? data.sampleQueue
      : data.sampleQueue;

  return (
    <div className="space-y-4">
      {/* Tiêu đề trang */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[20px] font-semibold text-[#172B45]">
            {activeSubRoute === 'ops-tracking'
              ? 'Tiến trình mẫu vận hành'
              : activeSubRoute === 'ops-alerts'
              ? 'Cảnh báo rủi ro lâm sàng'
              : activeSubRoute === 'ops-orders'
              ? 'Danh sách chỉ định cận lâm sàng'
              : activeSubRoute === 'ops-systems'
              ? 'Kết nối hệ thống & dịch vụ'
              : activeSubRoute === 'ops-reports'
              ? 'Báo cáo vận hành SLA'
              : 'Tổng quan vận hành'}
          </h1>
          <p className="text-[11px] text-[#667A91] mt-1">
            Theo dõi mẫu, cảnh báo và dịch vụ liên thông
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="h-[30px] px-3 rounded-[8px] bg-white border border-[#DEE8F2] text-[10px] font-semibold text-[#667A91] inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            <span>{data.lastUpdated}</span>
          </div>
          <span className="h-[30px] px-3.5 rounded-full bg-[#E8F7ED] text-[#1A995C] text-[10px] font-semibold inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1A995C]" />
            <span>LIVE</span>
          </span>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {data.kpis.map((kpi) => {
          const style = KPI_STYLE[kpi.tone] || KPI_STYLE.blue;
          return (
            <div
              key={kpi.id}
              className="bg-white border border-[#DEE8F2] rounded-[12px] px-4 py-3.5 flex flex-col justify-between min-h-[100px]"
            >
              <div className="flex items-center justify-between">
                <span className={`text-[24px] font-semibold leading-none ${style.value}`}>
                  {kpi.value}
                </span>
                <span
                  className={`w-[28px] h-[28px] rounded-[8px] flex items-center justify-center ${style.iconBg}`}
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
              <div className="mt-2.5">
                <p className="text-[12px] font-semibold text-[#172B45]">{kpi.title}</p>
                <p className="text-[10px] text-[#667A91] mt-0.5">{kpi.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tiến trình và cảnh báo */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_400px] gap-4 items-start">
        {/* Left: Bảng tiến trình mẫu theo thời gian thực */}
        <div className="bg-white border border-[#DEE8F2] rounded-[13px] p-4 overflow-x-auto">
          <div className="min-w-[620px]">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-[13px] font-semibold text-[#172B45]">
                Tiến trình mẫu theo thời gian thực
              </h2>
              <button
                type="button"
                onClick={() => {
                  setShowAllSamples((prev) => !prev);
                  onNavigate?.('ops-tracking');
                }}
                className="text-[10px] font-semibold text-[#0066CC] hover:underline"
              >
                Xem tất cả →
              </button>
            </div>

            <div className="grid grid-cols-[105px_1.3fr_1.4fr_1.2fr] gap-2 bg-[#F2F7FC] rounded-[6px] px-2.5 py-1.5 text-[9px] font-semibold text-[#667A91] uppercase">
              <div>MÃ MẪU</div>
              <div>BỆNH NHÂN / XÉT NGHIỆM</div>
              <div>TIẾN TRÌNH</div>
              <div>CẬP NHẬT</div>
            </div>

            <div className="divide-y divide-[#DEE8F2]/50 mt-1">
              {visibleSamples.map((row) => (
                <div
                  key={row.code}
                  className="grid grid-cols-[105px_1.3fr_1.4fr_1.2fr] gap-2 items-center px-2.5 py-3"
                >
                  <div>
                    <p className="text-[10px] font-semibold text-[#0066CC]">{row.code}</p>
                    <p className="text-[9px] text-[#667A91] mt-0.5">{row.date}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-[#172B45]">{row.patient}</p>
                    <p className="text-[9px] text-[#667A91] mt-0.5">{row.test}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((step) => (
                      <span
                        key={step}
                        className={`h-[5px] flex-1 max-w-[38px] rounded-[3px] ${
                          step <= row.stepsDone ? 'bg-[#00A896]' : 'bg-[#DEE8F2]'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex items-center justify-between gap-2 text-[9px]">
                    <span
                      className={`font-semibold ${
                        QUEUE_STATUS_COLOR[row.statusTone] || QUEUE_STATUS_COLOR.blue
                      }`}
                    >
                      {row.status}
                    </span>
                    <span className="text-[#667A91]">{row.syncTime}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Cảnh báo rủi ro cần chú ý */}
        <div className="bg-white border border-[#DEE8F2] rounded-[13px] p-4 space-y-2.5">
          <div className="flex items-center justify-between pb-1">
            <h2 className="text-[13px] font-semibold text-[#172B45]">
              Cảnh báo rủi ro cần chú ý
            </h2>
            <span className="px-2.5 h-[22px] rounded-full bg-[#FFEBEB] text-[#C73838] text-[9px] font-semibold inline-flex items-center">
              6 MỚI
            </span>
          </div>

          {data.riskAlerts.map((alert, idx) => {
            const style = ALERT_CARD_STYLE[alert.tone] || ALERT_CARD_STYLE.warning;
            return (
              <div key={idx} className={`${style.bg} rounded-[9px] px-3 py-2.5 space-y-1`}>
                <div className="flex items-center justify-between bg-white/80 rounded-[4px] px-1.5 py-0.5 text-[9px]">
                  <span className={`font-semibold ${style.label}`}>{alert.level}</span>
                  <span className="text-[#667A91]">{alert.time}</span>
                </div>
                <p className="text-[10px] font-semibold text-[#172B45] pt-0.5">
                  {alert.subject}
                </p>
                <p className="text-[9px] text-[#667A91]">{alert.detail}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Trạng thái dịch vụ liên thông */}
      <div className="bg-white border border-[#DEE8F2] rounded-[13px] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[13px] font-semibold text-[#172B45]">
            Kết nối hệ thống & dịch vụ
          </h2>
          <span className="text-[10px] text-[#667A91]">
            Kiểm tra gần nhất {data.lastSyncTime}{' '}
            {backendOnline ? '· Backend API Online' : ''}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {data.services.map((svc, idx) => (
            <div
              key={idx}
              className="bg-[#E8F7ED] rounded-[9px] px-3.5 py-3.5 flex items-center gap-3"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#1A995C] shrink-0" />
              <div>
                <p className="text-[11px] font-semibold text-[#172B45]">{svc.name}</p>
                <p className="text-[9px] text-[#667A91] mt-0.5">{svc.meta}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
