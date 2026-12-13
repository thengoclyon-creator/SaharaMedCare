import React, { useEffect, useRef, useState } from 'react';
import { Check, Sparkles, ShieldCheck } from 'lucide-react';

export default function LoginOtpView({
  onLoginSuccess,
  onEnterOperations,
  onOpenPasswordAuth,
}) {
  const [identifier, setIdentifier] = useState('PID-0084-2519');
  const [otp, setOtp] = useState(['2', '5', '1', '8', '0', '4']);
  const [agreed, setAgreed] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(42);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const otpRefs = useRef([]);

  useEffect(() => {
    if (secondsLeft <= 0) return undefined;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const handleOtpChange = (index, value) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const next = [...otp];
    next[index] = digit;
    setOtp(next);
    setError('');
    if (digit && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    const next = Array.from({ length: 6 }, (_, i) => pasted[i] || '');
    setOtp(next);
    const focusIdx = Math.min(pasted.length, 5);
    otpRefs.current[focusIdx]?.focus();
  };

  const handleResend = () => {
    setSecondsLeft(120);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const cleanId = identifier.trim();
    const otpCode = otp.join('');

    if (!cleanId) {
      setError('Vui lòng nhập số điện thoại, CCCD hoặc mã bệnh nhân (PID).');
      return;
    }
    if (otpCode.length < 6) {
      setError('Vui lòng nhập đủ 6 chữ số mã xác thực OTP.');
      return;
    }
    if (!agreed) {
      setError('Vui lòng đồng ý với chính sách bảo mật dữ liệu y tế để tiếp tục.');
      return;
    }

    setSubmitting(true);
    try {
      await onLoginSuccess(cleanId, otpCode);
    } catch (err) {
      setError(err.message || 'Không thể xác thực tài khoản.');
    } finally {
      setSubmitting(false);
    }
  };

  const formattedTimer = `00:${String(secondsLeft % 60).padStart(2, '0')}`;

  return (
    <div className="min-h-screen bg-[#F6F9FC] flex flex-col">
      {/* Thanh ứng dụng web */}
      <header className="h-[68px] bg-white border-b border-[#DEE8F2] px-6 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-[10px] bg-[#0066CC] text-white flex items-center justify-center text-[20px] font-semibold leading-none">
            +
          </div>
          <div>
            <p className="text-[12px] font-semibold text-[#0066CC] leading-tight tracking-wide">
              BỆNH VIỆN AN TÂM
            </p>
            <p className="text-[10px] text-[#667A91] leading-tight mt-0.5">
              Cổng thông tin bệnh nhân
            </p>
          </div>
        </div>
        <p className="hidden sm:block text-[11px] font-semibold text-[#667A91]">
          Bảo mật dữ liệu y tế &nbsp;·&nbsp; Trung tâm hỗ trợ 1900 1234
        </p>
      </header>

      {/* Khu vực đăng nhập web */}
      <main className="flex-1 flex items-center justify-center px-4 py-8 sm:px-6">
        <div className="w-full max-w-[980px] grid grid-cols-1 lg:grid-cols-[500px_480px] gap-0 lg:gap-0 items-stretch justify-center">
          {/* Card giới thiệu bên trái */}
          <section className="bg-[#0066CC] text-white rounded-t-[18px] lg:rounded-[18px] px-8 sm:px-10 py-10 flex flex-col justify-between min-h-[460px] lg:min-h-[540px] lg:mr-[-12px] z-0">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-[#D1E8FF] uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>CHĂM SÓC SỨC KHỎE KẾT NỐI</span>
              </div>
              <h1 className="text-[28px] sm:text-[31px] font-semibold leading-[1.2] mt-4">
                Hồ sơ sức khỏe
                <br />
                của bạn, trong tầm tay.
              </h1>
              <p className="text-[13px] text-[#E0F0FF] leading-relaxed mt-4 max-w-[400px]">
                Tra cứu kết quả cận lâm sàng, theo dõi tiến trình mẫu và kết nối với đội ngũ y tế trên một cổng thông tin an toàn.
              </p>

              <ul className="mt-7 space-y-4 text-[12px] font-semibold text-white">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#D1E8FF] shrink-0" />
                  <span>Kết quả được bảo mật theo hồ sơ PID</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#D1E8FF] shrink-0" />
                  <span>Theo dõi tiến trình xét nghiệm trực tiếp</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#D1E8FF] shrink-0" />
                  <span>Chatbot AI hỗ trợ đọc hiểu kết quả</span>
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#D1E8FF]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                Mã hồ sơ mẫu: PID-0084-2519 · BN2026-089
              </span>
              <button
                type="button"
                onClick={onEnterOperations}
                className="text-white underline underline-offset-2 hover:text-[#E0F0FF] font-semibold"
              >
                Vào điều hành vận hành →
              </button>
            </div>
          </section>

          {/* Biểu mẫu đăng nhập bên phải */}
          <section className="bg-white border border-[#DEE8F2] rounded-b-[16px] lg:rounded-[16px] px-6 sm:px-8 py-9 flex flex-col justify-center min-h-[520px] lg:min-h-[540px] z-10 shadow-sm">
            <h2 className="text-[22px] font-semibold text-[#172B45]">
              Đăng nhập tài khoản
            </h2>
            <p className="text-[12px] text-[#667A91] mt-1">
              Xác thực để truy cập hồ sơ của bạn.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              {/* Input PID / Phone / CCCD */}
              <div className="bg-white border border-[#DEE8F2] focus-within:border-[#0066CC] rounded-[9px] px-3 py-2.5 transition">
                <label
                  htmlFor="login-identifier"
                  className="block text-[10px] font-semibold text-[#667A91]"
                >
                  Số điện thoại / CCCD / Mã bệnh nhân (PID)
                </label>
                <input
                  id="login-identifier"
                  type="text"
                  value={identifier}
                  onChange={(e) => {
                    setIdentifier(e.target.value);
                    setError('');
                  }}
                  placeholder="Nhập số điện thoại, CCCD hoặc PID"
                  className="w-full mt-1 text-[13px] text-[#172B45] placeholder:text-[#667A91]/70 bg-transparent outline-none"
                />
              </div>

              {/* 6 OTP boxes */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-semibold text-[#667A91]">
                    Mã xác thực OTP 6 số
                  </span>
                  <button
                    type="button"
                    onClick={handleResend}
                    className="text-[10px] font-semibold text-[#0066CC] hover:underline"
                  >
                    {secondsLeft > 0 ? `Gửi lại mã · ${formattedTimer}` : 'Gửi lại mã OTP'}
                  </button>
                </div>
                <div className="grid grid-cols-6 gap-2 sm:gap-2.5" onPaste={handleOtpPaste}>
                  {otp.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => {
                        otpRefs.current[idx] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      aria-label={`Ô OTP ${idx + 1}`}
                      className="h-[46px] w-full bg-white border border-[#DEE8F2] focus:border-[#0066CC] focus:ring-2 focus:ring-[#E8F5FF] rounded-[8px] text-center text-[15px] font-semibold text-[#172B45] outline-none transition"
                    />
                  ))}
                </div>
              </div>

              {/* Checkbox */}
              <label className="flex items-center gap-2.5 bg-[#F6F9FC] rounded-[8px] px-3 py-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => {
                    setAgreed(e.target.checked);
                    setError('');
                  }}
                  className="sr-only"
                />
                <span
                  className={`w-[18px] h-[18px] rounded-[4px] flex items-center justify-center shrink-0 transition ${
                    agreed
                      ? 'bg-[#0066CC] text-white'
                      : 'bg-white border border-[#DEE8F2] text-transparent'
                  }`}
                >
                  <Check className="w-3 h-3 stroke-[3]" />
                </span>
                <span className="text-[10px] text-[#172B45] leading-snug">
                  Tôi đồng ý với chính sách bảo mật dữ liệu y tế và cho phép xử lý thông tin để cung cấp dịch vụ.
                </span>
              </label>

              {error && (
                <div className="rounded-[8px] bg-[#FFEBEB] px-3 py-2 text-[11px] font-medium text-[#C73838]">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full h-[44px] rounded-[9px] bg-[#0066CC] hover:bg-[#0052A3] disabled:opacity-60 text-white text-[12px] font-semibold transition"
              >
                {submitting ? 'Đang xác thực...' : 'Xác thực & đăng nhập'}
              </button>

              <p className="text-[10px] text-[#667A91] text-center pt-0.5">
                Mã OTP có hiệu lực trong 2 phút. Không chia sẻ mã với người khác.
              </p>

              {onOpenPasswordAuth && (
                <div className="pt-2 border-t border-[#DEE8F2] flex items-center justify-between text-[11px]">
                  <button
                    type="button"
                    onClick={() => onOpenPasswordAuth('login')}
                    className="text-[#0066CC] font-semibold hover:underline"
                  >
                    Đăng nhập mật khẩu / Bác sĩ
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenPasswordAuth('register')}
                    className="text-[#667A91] font-semibold hover:text-[#172B45]"
                  >
                    Đăng ký tài khoản mới
                  </button>
                </div>
              )}
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}
