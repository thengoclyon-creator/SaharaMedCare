import React, { useState } from 'react';
import { Contrast, Maximize2, Minimize2, Minus, Plus, Sun } from 'lucide-react';
import xrayChestImg from '../assets/xray-chest-pa.png';

export default function PortalDicomViewerView({ result, onBack }) {
  const study = result?.studyInfo || {
    studyUid: 'XR-250607-0128',
    captureDate: '07/06/2025 · 10:20',
    modality: 'DX · X-quang',
    region: 'Ngực thẳng PA',
    seriesCount: '1 series · 2 ảnh',
    syncText: 'Đồng bộ gần nhất 10:40:12 · Kết nối ổn định',
    series: [
      {
        code: '01',
        label: 'PA · Đang xem',
        image: xrayChestImg,
        windowLabel: 'PA · Cửa sổ phổi',
        defaultBrightness: 50,
        defaultContrast: 60,
      },
      {
        code: '02',
        label: 'Phim bên',
        image: xrayChestImg,
        windowLabel: 'Lateral · Cửa sổ trung thất',
        defaultBrightness: 54,
        defaultContrast: 68,
      },
    ],
  };

  const [activeIdx, setActiveIdx] = useState(0);
  const [zoom, setZoom] = useState(100);
  const [brightness, setBrightness] = useState(50);
  const [contrast, setContrast] = useState(60);
  const [fullscreen, setFullscreen] = useState(false);

  const currentSeries = study.series[activeIdx] || study.series[0];

  const handleSelectSeries = (idx) => {
    setActiveIdx(idx);
    const target = study.series[idx];
    if (target) {
      setBrightness(target.defaultBrightness ?? 50);
      setContrast(target.defaultContrast ?? 60);
    }
  };

  const cssBrightness = 0.5 + (brightness / 100) * 1.0; // 50% -> 1.0
  const cssContrast = 0.4 + (contrast / 100) * 1.0; // 60% -> 1.0

  return (
    <div className="space-y-4">
      {/* Tiêu đề trang */}
      <div>
        <h1 className="text-[20px] font-semibold text-[#172B45]">
          Trình xem ảnh DICOM / PACS
        </h1>
        <p className="text-[11px] text-[#667A91] mt-1">
          {study.region} · Study {study.studyUid} · {study.captureDate.split('·')[0].trim()}
        </p>
      </div>

      {/* Khu vực PACS desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_394px] gap-4 items-start">
        {/* Left: Khung ảnh xem PACS */}
        <div
          className={`bg-[#0D121A] rounded-[12px] p-3.5 flex flex-col gap-2.5 ${
            fullscreen ? 'fixed inset-4 z-50' : ''
          }`}
        >
          <div
            className={`relative rounded-[8px] overflow-hidden bg-black flex items-center justify-center ${
              fullscreen ? 'flex-1' : 'h-[440px] sm:h-[514px]'
            }`}
          >
            <img
              src={currentSeries.image || xrayChestImg}
              alt={study.region}
              style={{
                transform: `scale(${zoom / 100})`,
                filter: `brightness(${cssBrightness}) contrast(${cssContrast})`,
              }}
              className="w-full h-full object-contain transition-transform duration-150 select-none"
            />
          </div>

          {/* Thanh công cụ hình ảnh */}
          <div className="bg-white rounded-[8px] px-2.5 py-1.5 grid grid-cols-3 sm:grid-cols-6 gap-2">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(60, z - 10))}
              className="h-[28px] rounded-[6px] bg-[#F6F9FC] border border-[#DEE8F2] hover:border-[#0066CC] text-[#0066CC] text-[10px] font-semibold flex items-center justify-center gap-1"
            >
              <Minus className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={() => {
                setZoom(100);
                setBrightness(50);
                setContrast(60);
              }}
              className="h-[28px] rounded-[6px] bg-[#F6F9FC] border border-[#DEE8F2] hover:border-[#0066CC] text-[#0066CC] text-[10px] font-semibold flex items-center justify-center"
            >
              {zoom}%
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(200, z + 10))}
              className="h-[28px] rounded-[6px] bg-[#F6F9FC] border border-[#DEE8F2] hover:border-[#0066CC] text-[#0066CC] text-[10px] font-semibold flex items-center justify-center gap-1"
            >
              <Plus className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={() => setBrightness((b) => (b >= 80 ? 40 : b + 10))}
              className="h-[28px] rounded-[6px] bg-[#F6F9FC] border border-[#DEE8F2] hover:border-[#0066CC] text-[#0066CC] text-[10px] font-semibold flex items-center justify-center gap-1"
            >
              <Sun className="w-3 h-3" />
              <span>Sáng</span>
            </button>
            <button
              type="button"
              onClick={() => setContrast((c) => (c >= 90 ? 45 : c + 10))}
              className="h-[28px] rounded-[6px] bg-[#F6F9FC] border border-[#DEE8F2] hover:border-[#0066CC] text-[#0066CC] text-[10px] font-semibold flex items-center justify-center gap-1"
            >
              <Contrast className="w-3 h-3" />
              <span>Tương phản</span>
            </button>
            <button
              type="button"
              onClick={() => setFullscreen((f) => !f)}
              className="h-[28px] rounded-[6px] bg-[#F6F9FC] border border-[#DEE8F2] hover:border-[#0066CC] text-[#0066CC] text-[10px] font-semibold flex items-center justify-center gap-1"
            >
              {fullscreen ? <Minimize2 className="w-3 h-3" /> : <Maximize2 className="w-3 h-3" />}
              <span>{fullscreen ? 'Thu gọn' : 'Toàn màn hình'}</span>
            </button>
          </div>

          {/* Chú thích ảnh PACS */}
          <div className="bg-white rounded-[4px] px-2.5 py-1 flex items-center justify-between text-[9px]">
            <span className="text-[#667A91]">Ảnh mô phỏng · Không dùng để chẩn đoán</span>
            <span className="font-semibold text-[#667A91]">{currentSeries.windowLabel}</span>
          </div>
        </div>

        {/* Right: Thông tin và điều khiển PACS */}
        <div className="space-y-3">
          {/* Study information */}
          <div className="bg-white border border-[#DEE8F2] rounded-[11px] p-4 space-y-2.5">
            <h2 className="text-[13px] font-semibold text-[#172B45]">Study information</h2>
            <div className="space-y-2 text-[10px]">
              <div className="flex items-center justify-between">
                <span className="text-[#667A91]">Study UID</span>
                <span className="font-semibold text-[#172B45]">{study.studyUid}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#667A91]">Ngày chụp</span>
                <span className="font-semibold text-[#172B45]">{study.captureDate}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#667A91]">Modality</span>
                <span className="font-semibold text-[#172B45]">{study.modality}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#667A91]">Vùng chụp</span>
                <span className="font-semibold text-[#172B45]">{study.region}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#667A91]">Series / Instances</span>
                <span className="font-semibold text-[#172B45]">{study.seriesCount}</span>
              </div>
            </div>
          </div>

          {/* Cửa sổ hiển thị */}
          <div className="bg-white border border-[#DEE8F2] rounded-[11px] p-4 space-y-3.5">
            <h2 className="text-[12px] font-semibold text-[#172B45]">Cửa sổ hiển thị</h2>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[10px] font-semibold">
                <span className="text-[#667A91]">Độ sáng</span>
                <span className="text-[#0066CC]">{brightness}%</span>
              </div>
              <div className="relative h-2 bg-[#DEE8F2] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#00A896] rounded-full"
                  style={{ width: `${brightness}%` }}
                />
                <input
                  type="range"
                  min={20}
                  max={100}
                  value={brightness}
                  onChange={(e) => setBrightness(Number(e.target.value))}
                  aria-label="Độ sáng"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[10px] font-semibold">
                <span className="text-[#667A91]">Tương phản</span>
                <span className="text-[#0066CC]">{contrast}%</span>
              </div>
              <div className="relative h-2 bg-[#DEE8F2] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#00A896] rounded-full"
                  style={{ width: `${contrast}%` }}
                />
                <input
                  type="range"
                  min={20}
                  max={100}
                  value={contrast}
                  onChange={(e) => setContrast(Number(e.target.value))}
                  aria-label="Tương phản"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Series 1 / 1 */}
          <div className="bg-white border border-[#DEE8F2] rounded-[11px] p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h2 className="text-[12px] font-semibold text-[#172B45]">Series 1 / 1</h2>
              <span className="text-[9px] text-[#667A91]">{study.series.length} ảnh</span>
            </div>

            <div className="bg-[#F6F9FC] rounded-[8px] p-1.5 grid grid-cols-2 gap-2.5">
              {study.series.map((s, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={s.code}
                    type="button"
                    onClick={() => handleSelectSeries(idx)}
                    className={`rounded-[8px] p-2.5 text-left border transition ${
                      isSelected
                        ? 'bg-[#E8F5FF] border-[#0066CC]'
                        : 'bg-[#E8F5FF]/60 border-[#DEE8F2] hover:border-[#0066CC]/50'
                    }`}
                  >
                    <p className="text-[11px] font-semibold text-[#0066CC]">▣ {s.code}</p>
                    <p className="text-[9px] text-[#667A91] mt-1">{s.label}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* PACS status */}
          <div className="bg-[#E8F7ED] rounded-[9px] px-3.5 py-3">
            <p className="text-[11px] font-semibold text-[#1A995C] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#1A995C]" />
              <span>PACS đã đồng bộ</span>
            </p>
            <p className="text-[9px] text-[#667A91] mt-1">{study.syncText}</p>
          </div>

          <button
            type="button"
            onClick={onBack}
            className="w-full h-[40px] rounded-[8px] bg-white border border-[#DEE8F2] hover:border-[#0066CC] text-[#0066CC] text-[11px] font-semibold transition"
          >
            ‹ Quay lại phiếu kết quả
          </button>
        </div>
      </div>
    </div>
  );
}
