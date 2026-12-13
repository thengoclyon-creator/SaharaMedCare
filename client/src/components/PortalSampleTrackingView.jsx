import React from 'react';
import { Check } from 'lucide-react';

export default function PortalSampleTrackingView({ patient }) {
  const tracking = patient.sampleTracking;

  return (
    <div className="space-y-4">
      {/* Tiêu đề trang */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[20px] font-semibold text-[#172B45]">Tiến trình mẫu</h1>
          <p className="text-[11px] text-[#667A91] mt-1">
            Theo dõi từng bước xử lý chỉ định theo thời gian thực
          </p>
        </div>
        <span className="inline-flex items-center px-3.5 h-[26px] rounded-full bg-[#E8F7ED] text-[#1A995C] text-[10px] font-semibold">
          ĐANG ĐỒNG BỘ
        </span>
      </div>

      {/* Thông tin mẫu đang theo dõi */}
      <div className="bg-white border border-[#DEE8F2] rounded-[12px] px-4 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-center">
        <div>
          <p className="text-[9px] font-semibold text-[#667A91] uppercase">MÃ MẪU</p>
          <p className="text-[12px] font-semibold text-[#172B45] mt-1">{tracking.sampleCode}</p>
        </div>
        <div>
          <p className="text-[9px] font-semibold text-[#667A91] uppercase">BỆNH NHÂN</p>
          <p className="text-[12px] font-semibold text-[#172B45] mt-1">
            {patient.fullName} · {patient.patientId}
          </p>
        </div>
        <div>
          <p className="text-[9px] font-semibold text-[#667A91] uppercase">CHỈ ĐỊNH</p>
          <p className="text-[12px] font-semibold text-[#172B45] mt-1">{tracking.indication}</p>
        </div>
        <div>
          <p className="text-[9px] font-semibold text-[#667A91] uppercase">THỜI GIAN NHẬN</p>
          <p className="text-[12px] font-semibold text-[#172B45] mt-1">{tracking.receivedAt}</p>
        </div>
        <div className="flex lg:justify-end">
          <span className="inline-flex items-center gap-1.5 px-3.5 h-[26px] rounded-full bg-[#E8F7ED] text-[#1A995C] text-[10px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1A995C]" />
            <span>Đồng bộ {tracking.lastSync}</span>
          </span>
        </div>
      </div>

      {/* Tiến trình 5 bước */}
      <div className="bg-white border border-[#DEE8F2] rounded-[13px] px-5 py-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="text-[14px] font-semibold text-[#172B45]">Tiến độ xử lý</h2>
          <span className="text-[11px] font-semibold text-[#0066CC]">
            {tracking.stepSummary}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {tracking.steps.map((step) => {
            const isDone = step.status === 'done';
            const isActive = step.status === 'active';
            return (
              <div
                key={step.id}
                className={`rounded-[11px] px-3.5 py-3.5 border ${
                  isDone
                    ? 'bg-[#E8F7ED] border-[#DEE8F2]'
                    : isActive
                    ? 'bg-[#E8F5FF] border-[#0066CC]'
                    : 'bg-[#F6F9FC] border-[#DEE8F2]'
                }`}
              >
                <div
                  className={`w-[26px] h-[26px] rounded-full flex items-center justify-center text-[11px] font-semibold ${
                    isDone
                      ? 'bg-[#E8F7ED] text-[#172B45]'
                      : isActive
                      ? 'bg-[#0066CC] text-white'
                      : 'bg-[#F6F9FC] text-[#172B45]'
                  }`}
                >
                  {isDone ? <Check className="w-3.5 h-3.5 stroke-[2.5]" /> : isActive ? '●' : step.id}
                </div>
                <p className="text-[12px] font-semibold text-[#172B45] mt-2">{step.title}</p>
                <p className="text-[10px] text-[#667A91] mt-1">{step.timeMeta}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Chi tiết tiến trình và đồng bộ */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_396px] gap-4 items-start">
        {/* Left: Lịch sử cập nhật */}
        <div className="bg-white border border-[#DEE8F2] rounded-[12px] p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[14px] font-semibold text-[#172B45]">Lịch sử cập nhật</h2>
            <span className="text-[10px] text-[#667A91]">Tự động làm mới mỗi 30 giây</span>
          </div>

          <div className="divide-y divide-[#DEE8F2]/60">
            {tracking.history.map((item, idx) => (
              <div
                key={idx}
                className="py-3 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex items-center justify-center w-[56px] h-[26px] rounded-full bg-[#E8F5FF] text-[#0066CC] text-[10px] font-semibold shrink-0">
                    {item.time}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-[#172B45]">{item.title}</p>
                    <p className="text-[10px] text-[#667A91] mt-0.5 truncate">{item.desc}</p>
                  </div>
                </div>
                <span
                  className={`text-[10px] font-semibold shrink-0 ${
                    item.tone === 'success' ? 'text-[#1A995C]' : 'text-[#0066CC]'
                  }`}
                >
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Đồng bộ hệ thống */}
        <div className="bg-white border border-[#DEE8F2] rounded-[12px] p-4 space-y-2.5">
          <h2 className="text-[14px] font-semibold text-[#172B45] mb-1">Đồng bộ hệ thống</h2>
          {tracking.systems.map((sys, idx) => (
            <div
              key={idx}
              className="bg-[#E8F7ED] rounded-[9px] px-3 py-3 flex items-center gap-2.5"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#1A995C] shrink-0" />
              <div>
                <p className="text-[11px] font-semibold text-[#172B45]">{sys.name}</p>
                <p className="text-[10px] text-[#667A91] mt-0.5">{sys.meta}</p>
              </div>
            </div>
          ))}
          <p className="text-[10px] font-semibold text-[#00A896] pt-1">
            Đồng bộ tự động đang bật
          </p>
        </div>
      </div>
    </div>
  );
}
