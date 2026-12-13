import React, { useState } from 'react';
import { Calendar, CheckCircle2, MapPin, Phone, Search, ShieldCheck, User } from 'lucide-react';

export function PortalAppointmentsView({ patient, onOpenGuide }) {
  const [booked, setBooked] = useState(false);
  const [department, setDepartment] = useState('Nội tiết · Đái tháo đường');
  const [date, setDate] = useState('2025-06-27');
  const [timeSlot, setTimeSlot] = useState('09:30');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[20px] font-semibold text-[#172B45]">Lịch hẹn khám</h1>
          <p className="text-[11px] text-[#667A91] mt-1">
            Quản lý lịch tái khám và đặt hẹn trực tuyến · {patient.patientId}
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenGuide}
          className="h-[36px] px-4 rounded-[8px] bg-white border border-[#DEE8F2] hover:border-[#0066CC] text-[#0066CC] text-[11px] font-semibold transition"
        >
          Hướng dẫn chuẩn bị xét nghiệm
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-4 items-start">
        <div className="bg-white border border-[#DEE8F2] rounded-[12px] p-4 space-y-3">
          <h2 className="text-[14px] font-semibold text-[#172B45]">Lịch hẹn hiện có</h2>
          {patient.appointments.map((apt) => (
            <div
              key={apt.id}
              className="bg-[#F6F9FC] rounded-[10px] p-3.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                <div className="w-[52px] h-[52px] rounded-[8px] bg-[#E8F5FF] text-[#0066CC] flex flex-col items-center justify-center shrink-0 leading-tight">
                  <span className="text-[13px] font-semibold">{apt.day}</span>
                  <span className="text-[11px] font-semibold">{apt.monthLabel}</span>
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-[#172B45]">{apt.title}</p>
                  <p className="text-[11px] text-[#667A91] mt-0.5">
                    {apt.doctor} · {apt.dateLabel}
                  </p>
                  <p className="text-[10px] text-[#667A91] mt-1 inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    <span>{apt.room}</span>
                  </p>
                </div>
              </div>
              <span
                className={`px-3 h-[26px] rounded-full text-[10px] font-semibold inline-flex items-center shrink-0 ${
                  apt.status === 'ĐÃ XÁC NHẬN'
                    ? 'bg-[#E8F7ED] text-[#1A995C]'
                    : 'bg-[#FFF5D9] text-[#BF780A]'
                }`}
              >
                {apt.status}
              </span>
            </div>
          ))}
        </div>

        <div className="bg-white border border-[#DEE8F2] rounded-[12px] p-4 space-y-3">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#0066CC]" />
            <h2 className="text-[14px] font-semibold text-[#172B45]">Đặt lịch tái khám mới</h2>
          </div>

          <div className="space-y-2.5 text-[11px]">
            <div>
              <label className="block text-[10px] font-semibold text-[#667A91] mb-1">
                Chuyên khoa
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full h-[38px] px-3 rounded-[8px] border border-[#DEE8F2] bg-white text-[#172B45] outline-none focus:border-[#0066CC]"
              >
                <option>Nội tiết · Đái tháo đường</option>
                <option>Nội tổng quát</option>
                <option>Tim mạch · Huyết áp</option>
                <option>Tiêu hóa · Gan mật</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[10px] font-semibold text-[#667A91] mb-1">
                  Ngày khám
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full h-[38px] px-3 rounded-[8px] border border-[#DEE8F2] bg-white text-[#172B45] outline-none focus:border-[#0066CC]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-[#667A91] mb-1">
                  Khung giờ
                </label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full h-[38px] px-3 rounded-[8px] border border-[#DEE8F2] bg-white text-[#172B45] outline-none focus:border-[#0066CC]"
                >
                  <option>08:00</option>
                  <option>09:30</option>
                  <option>10:30</option>
                  <option>14:00</option>
                </select>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setBooked(true)}
            className="w-full h-[40px] rounded-[8px] bg-[#0066CC] hover:bg-[#0052A3] text-white text-[11px] font-semibold transition"
          >
            Xác nhận đặt lịch
          </button>

          {booked && (
            <div className="bg-[#E8F7ED] rounded-[8px] px-3 py-2.5 text-[11px] text-[#1A995C] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Đã gửi yêu cầu hẹn {department} ({timeSlot}).</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function PortalProfileView({
  patient,
  onLookupPatient,
  lookupLoading,
  lookupError,
  onOpenPriceCatalog,
}) {
  const [codeInput, setCodeInput] = useState(patient.patientId);
  const [phoneInput, setPhoneInput] = useState(patient.phone || '0912345678');

  const handleLookup = (e) => {
    e.preventDefault();
    onLookupPatient?.(codeInput, phoneInput);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[20px] font-semibold text-[#172B45]">Hồ sơ bệnh nhân</h1>
          <p className="text-[11px] text-[#667A91] mt-1">
            Thông tin hành chính, bảo hiểm y tế và tra cứu hồ sơ PID
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3.5 h-[26px] rounded-full bg-[#E8F7ED] text-[#1A995C] text-[10px] font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>HỒ SƠ ĐÃ XÁC THỰC</span>
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-4 items-start">
        <div className="bg-white border border-[#DEE8F2] rounded-[12px] p-5 space-y-4">
          <div className="flex items-center gap-3.5 pb-4 border-b border-[#DEE8F2]">
            <div className="w-12 h-12 rounded-full bg-[#E8F5FF] text-[#0066CC] flex items-center justify-center text-[15px] font-semibold">
              {patient.initials}
            </div>
            <div>
              <h2 className="text-[16px] font-semibold text-[#172B45]">{patient.fullName}</h2>
              <p className="text-[11px] text-[#667A91] mt-0.5">
                {patient.patientId} · {patient.gender} · {patient.age} tuổi
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[11px]">
            <div className="bg-[#F6F9FC] rounded-[9px] p-3">
              <p className="text-[9px] font-semibold text-[#667A91] uppercase">SỐ ĐIỆN THOẠI</p>
              <p className="font-semibold text-[#172B45] mt-1 inline-flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#0066CC]" />
                <span>{patient.phone}</span>
              </p>
            </div>
            <div className="bg-[#F6F9FC] rounded-[9px] p-3">
              <p className="text-[9px] font-semibold text-[#667A91] uppercase">CCCD / CMND</p>
              <p className="font-semibold text-[#172B45] mt-1 inline-flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#0066CC]" />
                <span>{patient.nationalId}</span>
              </p>
            </div>
            <div className="bg-[#F6F9FC] rounded-[9px] p-3">
              <p className="text-[9px] font-semibold text-[#667A91] uppercase">THẺ BHYT</p>
              <p className="font-semibold text-[#172B45] mt-1">{patient.insuranceNumber}</p>
            </div>
            <div className="bg-[#F6F9FC] rounded-[9px] p-3">
              <p className="text-[9px] font-semibold text-[#667A91] uppercase">ĐỊA CHỈ</p>
              <p className="font-semibold text-[#172B45] mt-1">{patient.address}</p>
            </div>
          </div>

          <div className="pt-1 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onOpenPriceCatalog}
              className="h-[36px] px-4 rounded-[8px] bg-[#E8F5FF] text-[#0066CC] text-[11px] font-semibold hover:bg-[#D1E8FF] transition"
            >
              Xem bảng giá dịch vụ BHYT
            </button>
          </div>
        </div>

        {/* Tra cứu hồ sơ khác qua Backend API */}
        <form
          onSubmit={handleLookup}
          className="bg-white border border-[#DEE8F2] rounded-[12px] p-4 space-y-3"
        >
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-[#0066CC]" />
            <h2 className="text-[14px] font-semibold text-[#172B45]">Tra cứu hồ sơ PID</h2>
          </div>
          <p className="text-[10px] text-[#667A91]">
            Kết nối REST API Backend hoặc dữ liệu mẫu: PID-0084-2519, BN2026-089, BN2026-042, BN2026-105.
          </p>
          <div>
            <label className="block text-[10px] font-semibold text-[#667A91] mb-1">
              Mã hồ sơ bệnh nhân
            </label>
            <input
              type="text"
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              className="w-full h-[38px] px-3 rounded-[8px] border border-[#DEE8F2] text-[11px] text-[#172B45] outline-none focus:border-[#0066CC]"
            />
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-[#667A91] mb-1">
              Số điện thoại xác thực
            </label>
            <input
              type="text"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              className="w-full h-[38px] px-3 rounded-[8px] border border-[#DEE8F2] text-[11px] text-[#172B45] outline-none focus:border-[#0066CC]"
            />
          </div>

          {lookupError && (
            <div className="bg-[#FFEBEB] text-[#C73838] rounded-[8px] px-3 py-2 text-[10px] font-medium">
              {lookupError}
            </div>
          )}

          <button
            type="submit"
            disabled={lookupLoading}
            className="w-full h-[38px] rounded-[8px] bg-[#0066CC] hover:bg-[#0052A3] disabled:opacity-60 text-white text-[11px] font-semibold transition"
          >
            {lookupLoading ? 'Đang tra cứu...' : 'Nạp hồ sơ bệnh nhân'}
          </button>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {[
              { code: 'PID-0084-2519', phone: '0912345678' },
              { code: 'BN2026-089', phone: '0912345678' },
              { code: 'BN2026-042', phone: '0987654321' },
            ].map((sample) => (
              <button
                key={sample.code}
                type="button"
                onClick={() => {
                  setCodeInput(sample.code);
                  setPhoneInput(sample.phone);
                  onLookupPatient?.(sample.code, sample.phone);
                }}
                className="px-2.5 py-1 rounded-[6px] bg-[#F6F9FC] hover:bg-[#E8F5FF] text-[10px] font-semibold text-[#0066CC]"
              >
                {sample.code}
              </button>
            ))}
          </div>
        </form>
      </div>
    </div>
  );
}
