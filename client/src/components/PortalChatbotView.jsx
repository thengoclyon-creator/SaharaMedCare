import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle, ArrowUp, ChevronDown, FileText, Info, Sparkles } from 'lucide-react';
import { askAIChatbotApi } from '../services/api';

function buildLocalAiReply(question, result) {
  const q = question.toLowerCase();
  const abnormal = (result?.indicators || []).filter((i) => i.tone !== 'success');
  const firstAbn = abnormal[0];

  if (q.includes('mục tiêu')) {
    return {
      lead: 'Mục tiêu kiểm soát chỉ số cần được cá nhân hóa theo độ tuổi, bệnh sử và phác đồ điều trị của bác sĩ.',
      highlightTitle: 'Tham chiếu phổ biến trên phiếu:',
      highlightBody: firstAbn
        ? `${firstAbn.name} có ngưỡng tham chiếu ${firstAbn.ref} (hiện tại ${firstAbn.value}). Bác sĩ sẽ đặt mục tiêu phù hợp riêng cho bạn.`
        : 'Các chỉ số hiện tại đang nằm trong ngưỡng tham chiếu chuẩn.',
      footer: 'Bạn nên mang phiếu kết quả này trong buổi tái khám để bác sĩ tư vấn mục tiêu cụ thể.',
    };
  }

  if (q.includes('khi nào') || q.includes('kiểm tra lại') || q.includes('xét nghiệm lại')) {
    return {
      lead: 'Thời điểm xét nghiệm lại phụ thuộc vào mức độ thay đổi của chỉ số và hướng dẫn từ bác sĩ điều trị.',
      highlightTitle: 'Khuyến nghị tham khảo chung:',
      highlightBody:
        'Với các chỉ số như HbA1c thường được kiểm tra lại sau khoảng 3 tháng; đường huyết lúc đói hoặc lipid máu có thể theo dõi sớm hơn theo lịch hẹn.',
      footer: 'Hãy giữ lịch tái khám gần nhất để bác sĩ xác nhận thời gian xét nghiệm phù hợp.',
    };
  }

  if (q.includes('chuẩn bị')) {
    return {
      lead: 'Trước buổi khám và xét nghiệm kiểm tra lại, bạn nên chuẩn bị đầy đủ thông tin để bác sĩ đánh giá chính xác nhất.',
      highlightTitle: 'Danh sách chuẩn bị nhanh:',
      highlightBody:
        'Nhịn ăn 8–10 giờ trước khi lấy máu buổi sáng (chỉ uống nước lọc), mang theo đơn thuốc đang dùng và ghi chú các triệu chứng gần đây nếu có.',
      footer: 'Nếu cần hỗ trợ thêm về quy trình lấy mẫu, hãy liên hệ tổng đài 1900 1234.',
    };
  }

  return {
    lead: result?.aiSummary
      ? result.aiSummary
      : 'HbA1c phản ánh mức đường huyết trung bình trong khoảng 2–3 tháng gần đây. Kết quả 6.4% cao nhẹ hơn khoảng tham chiếu 4.0–6.0% trên phiếu.',
    highlightTitle: 'Điều này chưa tự xác lập một chẩn đoán.',
    highlightBody: 'Bác sĩ sẽ xem xét thêm bệnh sử, triệu chứng và kết quả liên quan.',
    footer:
      'Bạn có thể hỏi về mục tiêu phù hợp với mình, thời điểm xét nghiệm lại và các bước theo dõi tiếp theo.',
  };
}

export default function PortalChatbotView({
  patient,
  results,
  selectedResult,
  onSelectResult,
  initialPrompt,
  onConsumeInitialPrompt,
}) {
  const activeResult = selectedResult || results[0];
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState(() => [
    {
      id: 'u-1',
      sender: 'user',
      text: 'Tôi nên hỏi bác sĩ gì về HbA1c 6.4%?',
    },
    {
      id: 'a-1',
      sender: 'ai',
      lead:
        'HbA1c phản ánh mức đường huyết trung bình trong khoảng 2–3 tháng gần đây. Kết quả 6.4% cao nhẹ hơn khoảng tham chiếu 4.0–6.0% trên phiếu.',
      highlightTitle: 'Điều này chưa tự xác lập một chẩn đoán.',
      highlightBody: 'Bác sĩ sẽ xem xét thêm bệnh sử, triệu chứng và kết quả liên quan.',
      footer:
        'Bạn có thể hỏi về mục tiêu HbA1c phù hợp với mình, thời điểm xét nghiệm lại và các bước theo dõi tiếp theo.',
    },
  ]);

  const chatEndRef = useRef(null);

  useEffect(() => {
    if (initialPrompt && initialPrompt.trim()) {
      handleSend(initialPrompt);
      onConsumeInitialPrompt?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (customText) => {
    const text = (customText ?? input).trim();
    if (!text || loading) return;

    if (!customText) setInput('');

    const userMsg = { id: `u-${Date.now()}`, sender: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const apiReply = await askAIChatbotApi(text, {
        patientId: patient.patientId,
        fullName: patient.fullName,
        orderId: activeResult?.id,
        indicators: activeResult?.indicators,
      });

      const isFallbackNotice =
        !apiReply ||
        apiReply.includes('Giai đoạn 2') ||
        apiReply.includes('chuẩn bị kết nối');

      if (!isFallbackNotice) {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            sender: 'ai',
            lead: apiReply,
            highlightTitle: 'Lưu ý tư vấn y khoa',
            highlightBody: 'Thông tin mang tính chất hỗ trợ đọc hiểu, hãy trao đổi trực tiếp với bác sĩ.',
            footer: 'Bạn có thể chọn thêm gợi ý bên phải để tiếp tục.',
          },
        ]);
      } else {
        const local = buildLocalAiReply(text, activeResult);
        setMessages((prev) => [...prev, { id: `a-${Date.now()}`, sender: 'ai', ...local }]);
      }
    } catch {
      const local = buildLocalAiReply(text, activeResult);
      setMessages((prev) => [...prev, { id: `a-${Date.now()}`, sender: 'ai', ...local }]);
    } finally {
      setLoading(false);
    }
  };

  const primaryAlert = (activeResult?.indicators || []).find((i) => i.tone !== 'success');
  const secondaryNormal = (activeResult?.indicators || []).find((i) => i.tone === 'success');

  return (
    <div className="space-y-4">
      {/* Header */}
      <div>
        <h1 className="text-[20px] font-semibold text-[#172B45]">
          Chatbot AI · Giải thích kết quả
        </h1>
        <p className="text-[11px] text-[#667A91] mt-1">
          Trao đổi về phiếu xét nghiệm và chuẩn bị câu hỏi tái khám
        </p>
      </div>

      {/* Không gian hội thoại web */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_392px] gap-4 items-start">
        {/* Left: Khung hội thoại AI */}
        <div className="bg-white border border-[#DEE8F2] rounded-[12px] p-4 flex flex-col min-h-[620px]">
          {/* Phiếu đang hỏi selector */}
          <div className="relative bg-[#F6F9FC] rounded-[9px] px-3 h-[46px] flex items-center gap-2.5">
            <FileText className="w-4 h-4 text-[#0066CC] shrink-0" />
            <select
              value={activeResult?.id || ''}
              onChange={(e) => {
                const found = results.find((r) => r.id === e.target.value);
                if (found) onSelectResult(found);
              }}
              className="w-full bg-transparent text-[11px] font-semibold text-[#172B45] outline-none appearance-none cursor-pointer pr-6"
            >
              {results.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title} · {r.examDate} · {r.id}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-[#667A91] pointer-events-none shrink-0" />
          </div>

          {/* Lưu ý y khoa */}
          <div className="mt-3 bg-[#FFF5D9] rounded-[8px] px-3 py-2.5 flex items-center gap-2.5">
            <Info className="w-4 h-4 text-[#BF780A] shrink-0" />
            <p className="text-[10px] text-[#172B45]">
              AI hỗ trợ giải thích thông tin, không thay thế chẩn đoán hoặc tư vấn của bác sĩ.
            </p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto py-4 space-y-3 pr-1 max-h-[400px]">
            {messages.map((msg) =>
              msg.sender === 'user' ? (
                <div key={msg.id} className="flex justify-start">
                  <div className="bg-[#0066CC] text-white rounded-[10px] px-3.5 py-3 max-w-[430px] text-[11px] font-semibold leading-relaxed">
                    {msg.text}
                  </div>
                </div>
              ) : (
                <div
                  key={msg.id}
                  className="bg-[#F6F9FC] rounded-[11px] p-3.5 space-y-2.5 max-w-[668px]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-[22px] h-[22px] rounded-[7px] bg-[#00A896] text-white flex items-center justify-center">
                        <Sparkles className="w-3 h-3" />
                      </span>
                      <span className="text-[11px] font-semibold text-[#00A896]">
                        Trợ lý sức khỏe AI
                      </span>
                    </div>
                    <span className="inline-flex items-center justify-center px-3 h-[24px] rounded-full bg-[#E5F7F2] text-[#00A896] text-[9px] font-semibold">
                      GIẢI THÍCH
                    </span>
                  </div>

                  <p className="text-[11px] text-[#172B45] leading-relaxed">{msg.lead}</p>

                  {msg.highlightTitle && (
                    <div className="bg-white rounded-[8px] px-3 py-2.5">
                      <p className="text-[10px] font-semibold text-[#172B45]">
                        {msg.highlightTitle}
                      </p>
                      <p className="text-[10px] text-[#667A91] mt-1">{msg.highlightBody}</p>
                    </div>
                  )}

                  {msg.footer && (
                    <p className="text-[10px] text-[#172B45] leading-relaxed">{msg.footer}</p>
                  )}
                </div>
              )
            )}

            {loading && (
              <div className="bg-[#F6F9FC] rounded-[11px] px-3.5 py-3 text-[11px] text-[#667A91] max-w-[260px]">
                Trợ lý AI đang phân tích phiếu...
              </div>
            )}

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => handleSend('Mục tiêu của tôi là gì?')}
                className="h-[30px] px-4 rounded-[8px] bg-white border border-[#DEE8F2] hover:border-[#0066CC] text-[#0066CC] text-[10px] font-semibold transition"
              >
                Mục tiêu của tôi là gì?
              </button>
              <button
                type="button"
                onClick={() => handleSend('Khi nào xét nghiệm lại?')}
                className="h-[30px] px-4 rounded-[8px] bg-white border border-[#DEE8F2] hover:border-[#0066CC] text-[#0066CC] text-[10px] font-semibold transition"
              >
                Khi nào xét nghiệm lại?
              </button>
            </div>
            <div ref={chatEndRef} />
          </div>

          {/* Ô nhập câu hỏi */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="mt-2 bg-white border border-[#DEE8F2] focus-within:border-[#0066CC] rounded-[22px] h-[48px] pl-4 pr-2 flex items-center gap-2 transition"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Nhập câu hỏi về kết quả…"
              className="flex-1 bg-transparent text-[11px] text-[#172B45] placeholder:text-[#667A91] outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="w-[32px] h-[32px] rounded-full bg-[#0066CC] hover:bg-[#0052A3] disabled:opacity-50 text-white flex items-center justify-center shrink-0 transition"
              aria-label="Gửi câu hỏi"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Right: Ngữ cảnh và cảnh báo AI */}
        <div className="bg-white border border-[#DEE8F2] rounded-[12px] p-4 space-y-3">
          {/* Cảnh báo rủi ro tự động */}
          <div className="bg-[#FFEBEB] rounded-[9px] p-3.5 space-y-1.5">
            <p className="text-[10px] font-semibold text-[#C73838] inline-flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>CẢNH BÁO TỰ ĐỘNG</span>
            </p>
            <p className="text-[13px] font-semibold text-[#C73838]">
              {primaryAlert
                ? `${primaryAlert.name} ${primaryAlert.value} · ${primaryAlert.statusLabel}`
                : 'HbA1c 6.4% · Cao nhẹ'}
            </p>
            <p className="text-[10px] text-[#172B45]">
              Đối chiếu với ngưỡng của phiếu và trao đổi cùng bác sĩ.
            </p>
          </div>

          {/* Thông tin phiếu */}
          <div className="bg-[#F6F9FC] rounded-[9px] p-3.5 space-y-1.5">
            <p className="text-[12px] font-semibold text-[#172B45]">Thông tin phiếu</p>
            <ul className="text-[10px] text-[#667A91] space-y-1.5">
              <li>• Mã: {activeResult?.id}</li>
              <li>• Ngày: {activeResult?.examDate}</li>
              <li>• Khoa: {activeResult?.department.split('·')[0].trim()}</li>
              <li>
                •{' '}
                {secondaryNormal
                  ? `${secondaryNormal.name}: ${secondaryNormal.value} · ${secondaryNormal.statusLabel}`
                  : 'Glucose: 5.2 mmol/L · Bình thường'}
              </li>
            </ul>
          </div>

          {/* Gợi ý chuẩn bị tái khám */}
          <div className="bg-white border border-[#DEE8F2] rounded-[9px] p-3.5 space-y-2">
            <p className="text-[12px] font-semibold text-[#172B45]">Gợi ý chuẩn bị tái khám</p>
            {[
              'Mục tiêu HbA1c phù hợp của tôi là gì?',
              'Khi nào nên kiểm tra lại?',
              'Tôi có cần chuẩn bị gì trước buổi khám?',
            ].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => handleSend(q)}
                className="w-full text-left bg-[#E8F5FF] hover:bg-[#D1E8FF] rounded-[7px] px-3 py-2 text-[10px] font-semibold text-[#0066CC] transition"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Lưu ý sử dụng AI */}
          <div className="bg-[#E5F7F2] rounded-[9px] p-3">
            <p className="text-[11px] font-semibold text-[#00A896]">Thông tin hỗ trợ</p>
            <p className="text-[10px] text-[#172B45] leading-relaxed mt-1">
              Không thay thế hướng dẫn trực tiếp của nhân viên y tế. Nếu có triệu chứng cấp tính, liên hệ cơ sở y tế.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
