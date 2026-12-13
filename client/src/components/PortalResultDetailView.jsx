import React from 'react';
import { AlertTriangle, Download, Image as ImageIcon, Sparkles } from 'lucide-react';

const INDICATOR_TONE = {
  warning: {
    value: 'text-[#BF780A]',
    badge: 'bg-[#FFF5D9] text-[#BF780A]',
  },
  danger: {
    value: 'text-[#C73838]',
    badge: 'bg-[#FFEBEB] text-[#C73838]',
  },
  success: {
    value: 'text-[#1A995C]',
    badge: 'bg-[#E8F7ED] text-[#1A995C]',
  },
};

export default function PortalResultDetailView({
  patient,
  result,
  onOpenDicom,
  onOpenReport,
  onOpenChatbot,
  onBackToList,
}) {
  if (!result) return null;

  return (
    <div className="space-y-4">
      {/* Header + Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <button
            type="button"
            onClick={onBackToList}
            className="text-[10px] font-semibold text-[#0066CC] hover:underline mb-0.5 inline-block"
          >
            ‹ Danh sách kết quả
          </button>
          <h1 className="text-[20px] font-semibold text-[#172B45]">
            Chi tiết phiếu kết quả
          </h1>
          <p className="text-[11px] text-[#667A91] mt-0.5">
            Kết quả cận lâm sàng · Mã {result.id}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenDicom(result)}
            className="h-[36px] px-4 rounded-[8px] bg-white border border-[#DEE8F2] hover:border-[#0066CC] text-[#0066CC] text-[11px] font-semibold inline-flex items-center gap-2 transition"
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Xem ảnh DICOM/PACS</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenReport(result)}
            className="h-[36px] px-4 rounded-[8px] bg-[#0066CC] hover:bg-[#0052A3] text-white text-[11px] font-semibold inline-flex items-center gap-2 transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Xuất PDF / In</span>
          </button>
        </div>
      </div>

      {/* Thông tin bệnh nhân và phiếu */}
      <div className="bg-white border border-[#DEE8F2] rounded-[10px] px-4 py-3.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <p className="text-[9px] font-semibold text-[#667A91] uppercase">BỆNH NHÂN</p>
          <p className="text-[11px] font-semibold text-[#172B45] mt-1">
            {patient.fullName} · {patient.patientId}
          </p>
        </div>
        <div>
          <p className="text-[9px] font-semibold text-[#667A91] uppercase">PHIẾU</p>
          <p className="text-[11px] font-semibold text-[#172B45] mt-1">
            {result.title} · {result.id}
          </p>
        </div>
        <div>
          <p className="text-[9px] font-semibold text-[#667A91] uppercase">KHOA / BÁC SĨ</p>
          <p className="text-[11px] font-semibold text-[#172B45] mt-1">
            {result.department.split('·')[0].trim()} · {result.doctor}
          </p>
        </div>
        <div>
          <p className="text-[9px] font-semibold text-[#667A91] uppercase">NGÀY LẤY MẪU</p>
          <p className="text-[11px] font-semibold text-[#172B45] mt-1">{result.sampleTime}</p>
        </div>
      </div>

      {/* Cảnh báo rủi ro */}
      {result.alertBanner && (
        <div className="bg-[#FFF5D9] rounded-[10px] px-4 py-3.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-[34px] h-[34px] rounded-full bg-white text-[#BF780A] flex items-center justify-center shrink-0">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[12px] font-semibold text-[#BF780A]">
                {result.alertBanner.title}
              </p>
              <p className="text-[11px] text-[#172B45] mt-0.5">
                {result.alertBanner.description}
              </p>
            </div>
          </div>
          <span className="inline-flex items-center justify-center px-4 h-[26px] rounded-full bg-white text-[#BF780A] text-[10px] font-semibold shrink-0">
            {result.alertBanner.badge}
          </span>
        </div>
      )}

      {/* Bảng chỉ số và trợ giúp AI */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_390px] gap-4 items-start">
        {/* Left: Các chỉ số xét nghiệm */}
        <div className="bg-white border border-[#DEE8F2] rounded-[12px] p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[14px] font-semibold text-[#172B45]">
              Các chỉ số xét nghiệm
            </h2>
            <span className="text-[10px] text-[#667A91]">
              {result.indicators.length} chỉ số
            </span>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[540px]">
              <div className="grid grid-cols-[1.5fr_1fr_1.2fr_120px] gap-3 bg-[#F2F7FC] rounded-[6px] px-3 py-2 text-[9px] font-semibold text-[#667A91] uppercase">
                <div>TÊN CHỈ SỐ</div>
                <div>GIÁ TRỊ</div>
                <div>NGƯỠNG THAM CHIẾU</div>
                <div>TRẠNG THÁI</div>
              </div>

              <div className="divide-y divide-[#DEE8F2]/50 mt-1">
                {result.indicators.map((ind, idx) => {
                  const tone = INDICATOR_TONE[ind.tone] || INDICATOR_TONE.success;
                  return (
                    <div
                      key={idx}
                      className="grid grid-cols-[1.5fr_1fr_1.2fr_120px] gap-3 items-center px-3 py-3"
                    >
                      <div>
                        <p className="text-[11px] font-semibold text-[#172B45]">{ind.name}</p>
                        <p className="text-[9px] text-[#667A91] mt-0.5">{ind.sample}</p>
                      </div>
                      <div className={`text-[11px] font-semibold ${tone.value}`}>
                        {ind.value}
                      </div>
                      <div className="text-[10px] text-[#667A91]">{ind.ref}</div>
                      <div>
                        <span
                          className={`inline-flex items-center justify-center w-[108px] h-[26px] rounded-full text-[10px] font-semibold ${tone.badge}`}
                        >
                          {ind.statusLabel}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Hỏi Chatbot AI về phiếu này */}
        <div className="bg-white border border-[#DEE8F2] rounded-[12px] p-4 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-[26px] h-[26px] rounded-[8px] bg-[#00A896] text-white flex items-center justify-center shrink-0">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <h2 className="text-[13px] font-semibold text-[#172B45]">
              Hỏi Chatbot AI về phiếu này
            </h2>
          </div>

          <p className="text-[11px] text-[#667A91] leading-relaxed">
            Bạn có thể hỏi về ý nghĩa chỉ số, khoảng tham chiếu hoặc nội dung nên trao đổi với bác sĩ.
          </p>

          <div className="bg-[#E5F7F2] rounded-[9px] p-3.5">
            <p className="text-[11px] font-semibold text-[#00A896]">Tóm tắt kết quả</p>
            <p className="text-[11px] text-[#172B45] leading-relaxed mt-1.5">
              {result.aiSummary}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenChatbot(result)}
            className="w-full h-[38px] rounded-[8px] bg-[#0066CC] hover:bg-[#0052A3] text-white text-[11px] font-semibold transition"
          >
            Mở cuộc trò chuyện →
          </button>

          <button
            type="button"
            onClick={() => onOpenReport(result)}
            className="w-full bg-[#F6F9FC] hover:bg-[#E8F5FF]/60 rounded-[8px] p-3 text-left transition"
          >
            <p className="text-[11px] font-semibold text-[#172B45]">
              Tệp gốc · PDF · 1 trang
            </p>
            <p className="text-[10px] text-[#667A91] mt-1">
              Đã ký số · Có thể xuất bản in
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}
