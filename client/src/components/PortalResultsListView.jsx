import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Search } from 'lucide-react';

const FILTER_OPTIONS = [
  { id: 'all', label: 'Tất cả' },
  { id: 'lab', label: 'Xét nghiệm' },
  { id: 'dicom', label: 'DICOM/PACS' },
  { id: 'alert', label: 'Có cảnh báo rủi ro' },
];

const STATUS_BADGE_CLASS = {
  warning: 'bg-[#FFF5D9] text-[#BF780A]',
  info: 'bg-[#E8F5FF] text-[#0066CC]',
  success: 'bg-[#E8F7ED] text-[#1A995C]',
  danger: 'bg-[#FFEBEB] text-[#C73838]',
};

export default function PortalResultsListView({
  results,
  searchQuery,
  onSearchChange,
  onSelectResult,
}) {
  const [filter, setFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('newest');
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const filtered = useMemo(() => {
    const q = (searchQuery || '').trim().toLowerCase();
    const list = results.filter((item) => {
      if (filter === 'lab' && item.categoryType !== 'LAB') return false;
      if (filter === 'dicom' && item.categoryType !== 'DICOM') return false;
      if (filter === 'alert' && !item.hasAlert) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.department.toLowerCase().includes(q) ||
        item.examDate.toLowerCase().includes(q)
      );
    });

    if (sortOrder === 'oldest') {
      return [...list].reverse();
    }
    return list;
  }, [results, filter, searchQuery, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const startIdx = filtered.length === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endIdx = Math.min(safePage * pageSize, filtered.length);

  return (
    <div className="space-y-4">
      {/* Tiêu đề trang */}
      <div>
        <h1 className="text-[20px] font-semibold text-[#172B45]">Kết quả cận lâm sàng</h1>
        <p className="text-[11px] text-[#667A91] mt-1">
          Tra cứu xét nghiệm, chẩn đoán hình ảnh và cảnh báo rủi ro
        </p>
      </div>

      {/* Tìm kiếm và bộ lọc */}
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="flex items-center gap-2 bg-white border border-[#DEE8F2] focus-within:border-[#0066CC] rounded-[8px] h-[40px] px-3 w-full sm:w-[340px] transition">
          <Search className="w-4 h-4 text-[#667A91] shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              onSearchChange(e.target.value);
              setPage(1);
            }}
            placeholder="Tên phiếu, mã, khoa hoặc ngày khám…"
            className="w-full bg-transparent text-[11px] text-[#172B45] placeholder:text-[#667A91] outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {FILTER_OPTIONS.map((opt) => {
            const active = filter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setFilter(opt.id);
                  setPage(1);
                }}
                className={`h-[34px] px-4 rounded-full text-[11px] font-semibold border transition ${
                  active
                    ? 'bg-[#0066CC] border-[#0066CC] text-white'
                    : 'bg-white border-[#DEE8F2] text-[#667A91] hover:text-[#172B45]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tiêu đề danh sách */}
      <div className="flex items-center justify-between pt-1">
        <p className="text-[12px] font-semibold text-[#172B45]">
          {filtered.length} phiếu kết quả
        </p>
        <button
          type="button"
          onClick={() => setSortOrder((prev) => (prev === 'newest' ? 'oldest' : 'newest'))}
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#667A91] hover:text-[#172B45]"
        >
          <span>Sắp xếp: {sortOrder === 'newest' ? 'Mới nhất trước' : 'Cũ nhất trước'}</span>
          <ChevronDown className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Bảng kết quả cận lâm sàng */}
      <div className="bg-white border border-[#DEE8F2] rounded-[12px] p-3.5 overflow-x-auto">
        <div className="min-w-[760px]">
          <div className="grid grid-cols-[2.2fr_1.5fr_1fr_1.3fr_1fr_32px] gap-3 bg-[#F2F7FC] rounded-[7px] px-3 py-2.5 text-[9px] font-semibold text-[#667A91] uppercase tracking-wider">
            <div>PHIẾU KẾT QUẢ</div>
            <div>KHOA / LOẠI</div>
            <div>NGÀY KHÁM</div>
            <div>TIẾN TRÌNH</div>
            <div>TRẠNG THÁI</div>
            <div />
          </div>

          <div className="divide-y divide-[#DEE8F2]/60 mt-1">
            {pageItems.length === 0 ? (
              <div className="py-12 text-center text-[12px] text-[#667A91]">
                Không tìm thấy phiếu kết quả nào khớp với bộ lọc hiện tại.
              </div>
            ) : (
              pageItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectResult(item)}
                  className="w-full grid grid-cols-[2.2fr_1.5fr_1fr_1.3fr_1fr_32px] gap-3 items-center px-3 py-4 hover:bg-[#F6F9FC] rounded-[7px] text-left transition"
                >
                  <div>
                    <p className="text-[12px] font-semibold text-[#172B45]">{item.title}</p>
                    <p className="text-[10px] text-[#667A91] mt-0.5">{item.id}</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#172B45]">{item.department}</p>
                    <p className="text-[10px] text-[#667A91] mt-0.5">{item.patientName}</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-[#172B45]">{item.examDate}</p>
                    <p className="text-[10px] text-[#667A91] mt-0.5">{item.examTime}</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#172B45]">{item.progress}</p>
                    <p className="text-[10px] text-[#667A91] mt-0.5">{item.syncTime}</p>
                  </div>
                  <div>
                    <span
                      className={`inline-flex items-center justify-center min-w-[110px] h-[26px] px-3 rounded-full text-[10px] font-semibold ${
                        STATUS_BADGE_CLASS[item.statusTone] || STATUS_BADGE_CLASS.info
                      }`}
                    >
                      {item.statusBadge}
                    </span>
                  </div>
                  <div className="flex justify-end text-[#667A91]">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </button>
              ))
            )}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between pt-3 mt-2 border-t border-[#DEE8F2]/60 px-2">
            <p className="text-[10px] text-[#667A91]">
              Hiển thị {startIdx}–{endIdx} trong {filtered.length} phiếu
            </p>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="w-6 h-6 rounded-[6px] flex items-center justify-center text-[#667A91] hover:bg-[#F2F7FC] disabled:opacity-40"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPage(num)}
                  className={`w-6 h-6 rounded-[6px] text-[10px] font-semibold transition ${
                    num === safePage
                      ? 'bg-[#E8F5FF] text-[#0066CC]'
                      : 'text-[#667A91] hover:bg-[#F2F7FC]'
                  }`}
                >
                  {num}
                </button>
              ))}
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="w-6 h-6 rounded-[6px] flex items-center justify-center text-[#0066CC] hover:bg-[#E8F5FF] disabled:opacity-40"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
