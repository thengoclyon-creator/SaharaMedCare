import React, { useState } from 'react';
import { Check, Download, Lock, Printer, Share2 } from 'lucide-react';

export default function PortalReportExportView({ patient, result, onBack }) {
  const [sharedCopied, setSharedCopied] = useState(false);

  if (!result) return null;

  const rows = result.reportIndicators || result.indicators || [];

  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/?report=${encodeURIComponent(result.id)}&pid=${encodeURIComponent(patient.patientId)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      // Clipboard fallback ignored
    }
    setSharedCopied(true);
    setTimeout(() => setSharedCopied(false), 3000);
  };

  return (
    <div className="space-y-4">
      {/* Tiêu đề trang */}
      <div className="no-print flex flex-wrap items-center justify-between gap-2">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="text-[10px] font-semibold text-[#0066CC] hover:underline mb-0.5 inline-block"
          >
            ‹ Quay lại chi tiết phiếu
          </button>
          <h1 className="text-[20px] font-semibold text-[#172B45]">
            Xuất & xem trước báo cáo
          </h1>
          <p className="text-[11px] text-[#667A91] mt-0.5">
            Phiếu {result.id} · Bản xem trước sẵn sàng để xuất
          </p>
        </div>
      </div>

      {/* Báo cáo và cài đặt xuất */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_388px] gap-4 items-start">
        {/* Left: Bản xem trước phiếu kết quả (Printable A4 sheet) */}
        <div className="print-sheet bg-white border border-[#DEE8F2] rounded-[6px] px-6 sm:px-8 py-6 space-y-4">
          {/* Đầu trang báo cáo */}
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#DEE8F2]">
            <div className="flex items-center gap-3">
              <div className="w-[38px] h-[38px] rounded-[9px] bg-[#0066CC] text-white flex items-center justify-center text-[20px] font-semibold leading-none shrink-0">
                +
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[#0066CC]">BỆNH VIỆN AN TÂM</p>
                <p className="text-[9px] font-semibold text-[#667A91] mt-0.5">
                  KHOA XÉT NGHIỆM · BÁO CÁO KẾT QUẢ CẬN LÂM SÀNG
                </p>
              </div>
            </div>
            <span className="text-[10px] font-semibold text-[#1A995C] shrink-0">
              ĐÃ KÝ SỐ
            </span>
          </div>

          <h2 className="text-[15px] font-semibold text-[#172B45] text-center pt-1">
            PHIẾU KẾT QUẢ CẬN LÂM SÀNG
          </h2>

          {/* Thông tin người bệnh */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            <div>
              <p className="text-[8px] font-semibold text-[#667A91] uppercase">MÃ PHIẾU</p>
              <p className="text-[11px] font-semibold text-[#172B45] mt-1">{result.id}</p>
            </div>
            <div>
              <p className="text-[8px] font-semibold text-[#667A91] uppercase">HỌ TÊN</p>
              <p className="text-[11px] font-semibold text-[#172B45] mt-1">{patient.fullName}</p>
            </div>
            <div>
              <p className="text-[8px] font-semibold text-[#667A91] uppercase">MÃ BỆNH NHÂN</p>
              <p className="text-[11px] font-semibold text-[#172B45] mt-1">{patient.patientId}</p>
            </div>
            <div>
              <p className="text-[8px] font-semibold text-[#667A91] uppercase">NGÀY KHÁM</p>
              <p className="text-[11px] font-semibold text-[#172B45] mt-1">{result.examDate}</p>
            </div>
          </div>

          <p className="text-[10px] text-[#667A91]">
            Chuyên khoa: {result.department.split('·')[0].trim()} &nbsp;&nbsp;&nbsp; Bác sĩ chỉ định: {result.doctor}
          </p>

          {/* Bảng báo cáo */}
          <div>
            <div className="grid grid-cols-[1.5fr_1fr_1.1fr_100px] gap-2 bg-[#F2F7FC] rounded-[5px] px-3 py-2 text-[10px] font-semibold text-[#667A91]">
              <div>Tên chỉ số</div>
              <div>Giá trị đo</div>
              <div>Ngưỡng tham chiếu</div>
              <div>Đánh giá</div>
            </div>

            <div className="divide-y divide-[#DEE8F2]">
              {rows.map((row, idx) => {
                const colorClass =
                  row.tone === 'danger'
                    ? 'text-[#C73838]'
                    : row.tone === 'warning'
                    ? 'text-[#BF780A]'
                    : 'text-[#1A995C]';
                return (
                  <div
                    key={idx}
                    className="grid grid-cols-[1.5fr_1fr_1.1fr_100px] gap-2 items-center px-3 py-2.5 text-[10px]"
                  >
                    <div className="font-semibold text-[#172B45]">{row.name}</div>
                    <div className={`font-semibold ${colorClass}`}>{row.value}</div>
                    <div className="text-[#667A91]">{row.ref}</div>
                    <div className={`font-semibold ${colorClass}`}>
                      {row.evalLabel || row.statusLabel}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Ghi chú kết quả PDF */}
          {result.alertBanner && (
            <div className="bg-[#FFF5D9] rounded-[7px] px-3.5 py-2.5">
              <p className="text-[10px] font-semibold text-[#BF780A]">
                Lưu ý chuyên môn · {result.alertBanner.title.split('·')[1]?.trim() || 'Chỉ số cần theo dõi'}
              </p>
              <p className="text-[10px] text-[#172B45] mt-1">
                Kết quả cần được bác sĩ đối chiếu với bệnh sử và tình trạng lâm sàng.
              </p>
            </div>
          )}

          <p className="text-[9px] text-[#667A91] text-center pt-1">
            Bản điện tử · Thông tin sức khỏe bảo mật · Trang 1 / 1
          </p>
        </div>

        {/* Right: Tùy chọn xuất PDF */}
        <div className="no-print bg-white border border-[#DEE8F2] rounded-[12px] p-4 sm:p-5 space-y-3">
          <div>
            <h2 className="text-[15px] font-semibold text-[#172B45]">Xuất báo cáo</h2>
            <p className="text-[11px] text-[#667A91] mt-1">
              Chọn cách lưu hoặc gửi phiếu kết quả.
            </p>
          </div>

          {/* Định dạng PDF */}
          <div className="bg-[#E8F5FF] border border-[#0066CC] rounded-[9px] px-3 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-[34px] h-[34px] rounded-[7px] bg-[#0066CC] text-white flex items-center justify-center text-[9px] font-semibold shrink-0">
                PDF
              </div>
              <div>
                <p className="text-[12px] font-semibold text-[#172B45]">PDF · Khổ A4</p>
                <p className="text-[10px] text-[#667A91] mt-0.5">
                  1 trang · Sẵn sàng tải xuống
                </p>
              </div>
            </div>
            <span className="text-[#0066CC] text-[12px]">●</span>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="w-full h-[42px] rounded-[8px] bg-[#0066CC] hover:bg-[#0052A3] text-white text-[11px] font-semibold inline-flex items-center justify-center gap-2 transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Xuất PDF</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="w-full h-[42px] rounded-[8px] bg-white border border-[#DEE8F2] hover:border-[#0066CC] text-[#0066CC] text-[11px] font-semibold inline-flex items-center justify-center gap-2 transition"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>In phiếu</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="w-full h-[42px] rounded-[8px] bg-white border border-[#DEE8F2] hover:border-[#0066CC] text-[#0066CC] text-[11px] font-semibold inline-flex items-center justify-center gap-2 transition"
          >
            {sharedCopied ? <Check className="w-3.5 h-3.5 text-[#1A995C]" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{sharedCopied ? 'Đã sao chép liên kết an toàn' : 'Chia sẻ an toàn'}</span>
          </button>

          <div className="bg-[#E5F7F2] rounded-[9px] p-3.5">
            <p className="text-[11px] font-semibold text-[#00A896] inline-flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" />
              <span>Bảo mật khi chia sẻ</span>
            </p>
            <p className="text-[10px] text-[#172B45] leading-relaxed mt-1">
              Liên kết chia sẻ có kiểm soát quyền truy cập và thời hạn.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
