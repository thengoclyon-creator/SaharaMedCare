import React from 'react';
import { Calendar, Check, Clock3, Search, Sparkles } from 'lucide-react';

export default function PortalHomeView({
  patient,
  onOpenLatestResult,
  onNavigate,
  onOpenGuide,
}) {
  const nextAppointment = patient.appointments?.[0];
  const trackingSteps = patient.sampleTracking?.steps || [];

  return (
    <div className="space-y-4">
      {/* Tiêu đề trang */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[20px] font-semibold text-[#172B45] leading-tight">
            Chào buổi sáng, {patient.shortName} 👋
          </h1>
          <p className="text-[11px] text-[#667A91] mt-1">
            Tổng quan hồ sơ cá nhân · {patient.patientId}
          </p>
        </div>
        <span className="inline-flex items-center px-3.5 h-[26px] rounded-full bg-[#E8F7ED] text-[#1A995C] text-[10px] font-semibold tracking-wide">
          HỒ SƠ ĐÃ XÁC THỰC
        </span>
      </div>

      {/* Kết quả và lịch hẹn */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Kết quả mới nhất (Blue card) */}
        <div className="bg-[#0066CC] rounded-[14px] px-5 py-5 text-white flex flex-col justify-between min-h-[176px]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-semibold tracking-wider text-white/95 uppercase">
              KẾT QUẢ CẬN LÂM SÀNG MỚI NHẤT
            </span>
            <span className="inline-flex items-center justify-center px-3 h-[24px] rounded-full bg-[#E8F7ED] text-[#1A995C] text-[10px] font-semibold">
              MỚI
            </span>
          </div>

          <div className="my-2">
            <h2 className="text-[20px] font-semibold text-white leading-snug">
              {patient.latestOrder.title}
            </h2>
            <p className="text-[11px] text-[#DEEDFF] mt-1">
              {patient.latestOrder.date} · {patient.latestOrder.indicatorCount} chỉ số ·{' '}
              {patient.latestOrder.department}
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 pt-1">
            <span className="text-[11px] text-[#DEEDFF]">
              Mã phiếu {patient.latestOrder.id}
            </span>
            <button
              type="button"
              onClick={() => onOpenLatestResult(patient.latestOrder.targetResultId)}
              className="h-[34px] px-4 rounded-[9px] bg-white hover:bg-[#F2F7FC] text-[#0066CC] text-[11px] font-semibold inline-flex items-center gap-1.5 transition"
            >
              <span>Mở kết quả</span>
              <span>→</span>
            </button>
          </div>
        </div>

        {/* Lịch hẹn sắp tới (White card) */}
        <div className="bg-white border border-[#DEE8F2] rounded-[14px] px-5 py-5 flex flex-col justify-between min-h-[176px]">
          <div className="flex items-center justify-between">
            <h2 className="text-[14px] font-semibold text-[#172B45]">Lịch hẹn sắp tới</h2>
            <button
              type="button"
              onClick={() => onNavigate('appointments')}
              className="text-[11px] font-semibold text-[#0066CC] hover:underline"
            >
              Xem lịch →
            </button>
          </div>

          {nextAppointment && (
            <div className="mt-3 bg-[#F6F9FC] rounded-[9px] p-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-[52px] h-[52px] rounded-[8px] bg-[#E8F5FF] text-[#0066CC] flex flex-col items-center justify-center shrink-0 leading-tight">
                  <span className="text-[13px] font-semibold">{nextAppointment.day}</span>
                  <span className="text-[11px] font-semibold">{nextAppointment.monthLabel}</span>
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-[#172B45] truncate">
                    {nextAppointment.title}
                  </p>
                  <p className="text-[10px] text-[#667A91] mt-1 truncate">
                    {nextAppointment.doctor} · {nextAppointment.dateLabel}
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center justify-center px-3 h-[26px] rounded-full bg-[#E8F7ED] text-[#1A995C] text-[10px] font-semibold shrink-0">
                {nextAppointment.status}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Tiến trình mẫu đang xử lý */}
      <div className="bg-white border border-[#DEE8F2] rounded-[14px] px-5 py-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
          <h2 className="text-[14px] font-semibold text-[#172B45]">
            Tiến trình mẫu đang xử lý
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('tracking')}
            className="text-[11px] font-semibold text-[#0066CC] hover:underline"
          >
            {patient.sampleTracking.sampleCode} · Cập nhật 10:42 · Xem tiến trình →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {trackingSteps.map((step) => {
            const isDone = step.status === 'done';
            const isActive = step.status === 'active';
            return (
              <div
                key={step.id}
                onClick={() => onNavigate('tracking')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') onNavigate('tracking');
                }}
                className={`rounded-[9px] px-3 py-3 cursor-pointer transition border ${
                  isActive
                    ? 'bg-[#E8F5FF]/70 border-[#0066CC]/30'
                    : 'bg-[#F6F9FC] border-transparent hover:border-[#DEE8F2]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-semibold shrink-0 ${
                      isDone
                        ? 'bg-white text-[#1A995C]'
                        : isActive
                        ? 'bg-[#0066CC] text-white'
                        : 'bg-white text-[#667A91]'
                    }`}
                  >
                    {isDone ? <Check className="w-3 h-3 stroke-[2.5]" /> : isActive ? '●' : step.id}
                  </span>
                  <span className="text-[11px] font-semibold text-[#172B45] truncate">
                    {step.shortTitle}
                  </span>
                </div>
                <p className="text-[9px] text-[#667A91] mt-1.5 pl-7">
                  {isDone || isActive ? step.timeMeta : 'Chờ bước trước'}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Truy cập nhanh */}
      <div>
        <h2 className="text-[13px] font-semibold text-[#172B45] mb-2.5">Truy cập nhanh</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            type="button"
            onClick={() => onNavigate('results')}
            className="bg-white border border-[#DEE8F2] hover:border-[#0066CC]/50 rounded-[11px] px-3.5 py-4 flex items-center gap-3 text-left transition"
          >
            <div className="w-[38px] h-[38px] rounded-[10px] bg-[#E8F5FF] text-[#0066CC] flex items-center justify-center shrink-0">
              <Search className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[12px] font-semibold text-[#172B45]">Tra cứu kết quả</p>
              <p className="text-[10px] text-[#667A91] mt-0.5">Xem xét nghiệm, PACS</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('chatbot')}
            className="bg-white border border-[#DEE8F2] hover:border-[#0066CC]/50 rounded-[11px] px-3.5 py-4 flex items-center gap-3 text-left transition"
          >
            <div className="w-[38px] h-[38px] rounded-[10px] bg-[#E8F5FF] text-[#0066CC] flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[12px] font-semibold text-[#172B45]">Hỏi Chatbot AI</p>
              <p className="text-[10px] text-[#667A91] mt-0.5">Giải thích phiếu kết quả</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('appointments')}
            className="bg-white border border-[#DEE8F2] hover:border-[#0066CC]/50 rounded-[11px] px-3.5 py-4 flex items-center gap-3 text-left transition"
          >
            <div className="w-[38px] h-[38px] rounded-[10px] bg-[#E8F5FF] text-[#0066CC] flex items-center justify-center shrink-0">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[12px] font-semibold text-[#172B45]">Đặt lịch khám</p>
              <p className="text-[10px] text-[#667A91] mt-0.5">Chọn chuyên khoa và giờ</p>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenGuide}
            className="bg-white border border-[#DEE8F2] hover:border-[#0066CC]/50 rounded-[11px] px-3.5 py-4 flex items-center gap-3 text-left transition"
          >
            <div className="w-[38px] h-[38px] rounded-[10px] bg-[#E8F5FF] text-[#0066CC] flex items-center justify-center shrink-0">
              <Clock3 className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[12px] font-semibold text-[#172B45]">Chuẩn bị xét nghiệm</p>
              <p className="text-[10px] text-[#667A91] mt-0.5">Hướng dẫn trước khi đến</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
