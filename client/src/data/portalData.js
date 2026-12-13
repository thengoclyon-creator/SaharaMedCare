import xrayChestImg from '../assets/xray-chest-pa.png';
import { mockPatients } from './mockLabData';

/**
 * Dữ liệu chuẩn theo thiết kế Figma (Bệnh viện An Tâm · PID-0084-2519)
 * Kết hợp tương thích với dữ liệu Backend REST API (BN2026-089, BN2026-042, BN2026-105).
 */
export const FIGMA_DEFAULT_PATIENT = {
  patientId: 'PID-0084-2519',
  fullName: 'Nguyễn Minh Anh',
  shortName: 'Minh Anh',
  initials: 'MA',
  gender: 'Nữ',
  birthDate: '14/03/1995',
  age: 30,
  phone: '0912345678',
  nationalId: '079195008419',
  insuranceNumber: 'HS 4 79 79 00842519',
  address: '215 Nguyễn Văn Cừ, Phường 4, Quận 5, TP. Hồ Chí Minh',
  bloodType: 'O+',
  verified: true,

  latestOrder: {
    id: 'XN-250612-018',
    title: 'Xét nghiệm tổng quát',
    date: '12/06/2025',
    indicatorCount: 5,
    department: 'Khoa Xét nghiệm',
    targetResultId: 'XN-250608-042',
  },

  appointments: [
    {
      id: 'APT-2025-0620',
      day: '20',
      monthLabel: 'T6',
      title: 'Tái khám Nội tiết · 09:30',
      doctor: 'BS. Nguyễn Hoàng',
      dateLabel: 'Thứ Sáu, 20/06/2025',
      room: 'Phòng khám Nội tiết 04 · Tầng 2',
      status: 'ĐÃ XÁC NHẬN',
      note: 'Nhịn ăn sáng tối thiểu 8 tiếng trước khi lấy máu xét nghiệm kiểm tra lại.',
    },
    {
      id: 'APT-2025-0705',
      day: '05',
      monthLabel: 'T7',
      title: 'Khám tổng quát định kỳ · 08:15',
      doctor: 'TS. BS. Trần Minh Quân',
      dateLabel: 'Thứ Bảy, 05/07/2025',
      room: 'Phòng Khám Đa khoa 02 · Tầng 1',
      status: 'CHỜ XÁC NHẬN',
      note: 'Mang theo đơn thuốc đang sử dụng và phiếu kết quả gần nhất.',
    },
  ],

  sampleTracking: {
    sampleCode: 'XN-250612-018',
    indication: 'HbA1c, Glucose lúc đói',
    receivedAt: '12/06/2025 · 10:12',
    lastSync: '10:42:18',
    currentStep: 3, // 1..5
    stepSummary: 'Bước 3/5 · Đang phân tích',
    steps: [
      { id: 1, title: 'Tiếp nhận chỉ định', shortTitle: 'Tiếp nhận chỉ định', timeMeta: '10:12 · Đã tiếp nhận', status: 'done' },
      { id: 2, title: 'Lấy mẫu / Chụp chiếu', shortTitle: 'Lấy mẫu', timeMeta: '10:24 · Hoàn tất', status: 'done' },
      { id: 3, title: 'Đang phân tích', shortTitle: 'Đang phân tích', timeMeta: '10:42 · Đang xử lý', status: 'active' },
      { id: 4, title: 'Bác sĩ duyệt', shortTitle: 'Bác sĩ duyệt', timeMeta: 'Ước tính 11:10', status: 'pending' },
      { id: 5, title: 'Hoàn tất', shortTitle: 'Hoàn tất', timeMeta: 'Ước tính 11:30', status: 'pending' },
    ],
    history: [
      { time: '10:12', title: 'Tiếp nhận chỉ định', desc: 'Khoa Nội tiết gửi yêu cầu xét nghiệm', status: 'Hoàn tất', tone: 'success' },
      { time: '10:24', title: 'Lấy mẫu', desc: 'Mẫu máu đã được lấy tại khu lấy mẫu 02', status: 'Hoàn tất', tone: 'success' },
      { time: '10:28', title: 'Vận chuyển mẫu', desc: 'Mẫu đã tới phòng xét nghiệm trung tâm', status: 'Hoàn tất', tone: 'success' },
      { time: '10:42', title: 'Đang phân tích', desc: 'Máy xét nghiệm đang xử lý HbA1c và Glucose', status: 'Đang chạy', tone: 'info' },
    ],
    systems: [
      { name: 'LIS · Hệ thống xét nghiệm', meta: 'Đã đồng bộ · 10:42:18', ok: true },
      { name: 'PACS · Hình ảnh y khoa', meta: 'Đã đồng bộ · 10:40:12', ok: true },
      { name: 'API Gateway', meta: 'Đang hoạt động · 42 ms', ok: true },
    ],
  },

  results: [
    {
      id: 'XN-250608-042',
      title: 'HbA1c & đường huyết lúc đói',
      department: 'Nội tiết · Xét nghiệm',
      categoryType: 'LAB',
      patientName: 'Nguyễn Minh Anh',
      doctor: 'BS. Nguyễn Hoàng',
      examDate: '08/06/2025',
      examTime: '09:12',
      sampleTime: '08/06/2025 · 08:42',
      progress: 'Hoàn tất · 5 chỉ số',
      syncTime: 'Đồng bộ · 10:42',
      statusBadge: 'Cao nhẹ',
      statusTone: 'warning',
      hasAlert: true,
      hasDicom: true,
      relatedStudyId: 'XR-250607-0128',
      alertBanner: {
        title: 'Cần lưu ý · HbA1c cao hơn ngưỡng tham chiếu',
        description: 'Kết quả 6.4% so với khoảng 4.0–6.0%. Chỉ số cần được bác sĩ đánh giá cùng bệnh sử và các kết quả khác.',
        badge: 'THEO DÕI',
      },
      aiSummary: 'HbA1c cao nhẹ. Glucose trong khoảng tham chiếu. Hãy đối chiếu với bác sĩ trước khi đưa ra quyết định chăm sóc.',
      indicators: [
        { name: 'HbA1c', sample: 'Huyết thanh', value: '6.4%', ref: '4.0–6.0%', statusLabel: 'Cao', tone: 'warning' },
        { name: 'Glucose lúc đói', sample: 'Huyết thanh', value: '5.2 mmol/L', ref: '3.9–5.6', statusLabel: 'Bình thường', tone: 'success' },
        { name: 'Cholesterol', sample: 'Huyết thanh', value: '4.8 mmol/L', ref: '< 5.2', statusLabel: 'Bình thường', tone: 'success' },
        { name: 'LDL-C', sample: 'Huyết thanh', value: '3.1 mmol/L', ref: '< 3.4', statusLabel: 'Bình thường', tone: 'success' },
      ],
      reportIndicators: [
        { name: 'HbA1c', value: '6.4%', ref: '4.0–6.0%', evalLabel: 'Cao', tone: 'warning' },
        { name: 'Glucose lúc đói', value: '5.2 mmol/L', ref: '3.9–5.6', evalLabel: 'Bình thường', tone: 'success' },
        { name: 'Cholesterol', value: '4.8 mmol/L', ref: '< 5.2', evalLabel: 'Bình thường', tone: 'success' },
        { name: 'LDL-C', value: '3.1 mmol/L', ref: '< 3.4', evalLabel: 'Bình thường', tone: 'success' },
        { name: 'Hemoglobin', value: '139 g/L', ref: '120–160', evalLabel: 'Bình thường', tone: 'success' },
      ],
    },
    {
      id: 'XR-250607-0128',
      title: 'X-quang ngực thẳng PA',
      department: 'Chẩn đoán hình ảnh · PACS',
      categoryType: 'DICOM',
      patientName: 'Nguyễn Minh Anh',
      doctor: 'BS. CKI. Nguyễn Quốc Huy',
      examDate: '07/06/2025',
      examTime: '09:12',
      sampleTime: '07/06/2025 · 10:20',
      progress: 'Bác sĩ đã duyệt',
      syncTime: 'Đồng bộ · 10:42',
      statusBadge: 'Ảnh DICOM',
      statusTone: 'info',
      hasAlert: false,
      hasDicom: true,
      studyInfo: {
        studyUid: 'XR-250607-0128',
        captureDate: '07/06/2025 · 10:20',
        modality: 'DX · X-quang',
        region: 'Ngực thẳng PA',
        seriesCount: '1 series · 2 ảnh',
        syncText: 'Đồng bộ gần nhất 10:40:12 · Kết nối ổn định',
        series: [
          { code: '01', label: 'PA · Đang xem', image: xrayChestImg, windowLabel: 'PA · Cửa sổ phổi', defaultBrightness: 50, defaultContrast: 60 },
          { code: '02', label: 'Phim bên', image: xrayChestImg, windowLabel: 'Lateral · Cửa sổ trung thất', defaultBrightness: 54, defaultContrast: 68 },
        ],
      },
      aiSummary: 'Hai phế trường sáng đều, bóng tim không to, góc sườn hoành sáng nhọn. Chưa ghi nhận tổn thương cấp tính trên phim X-quang ngực thẳng.',
      indicators: [
        { name: 'Phế trường hai bên', sample: 'X-quang DR', value: 'Sáng đều', ref: 'Không thâm nhiễm', statusLabel: 'Bình thường', tone: 'success' },
        { name: 'Chỉ số tim / lồng ngực', sample: 'X-quang DR', value: '< 50%', ref: '< 50%', statusLabel: 'Bình thường', tone: 'success' },
      ],
      reportIndicators: [
        { name: 'Phế trường hai bên', value: 'Sáng đều', ref: 'Không thâm nhiễm', evalLabel: 'Bình thường', tone: 'success' },
        { name: 'Chỉ số tim / lồng ngực', value: '< 50%', ref: '< 50%', evalLabel: 'Bình thường', tone: 'success' },
      ],
    },
    {
      id: 'XN-250602-031',
      title: 'Công thức máu toàn bộ',
      department: 'Khoa Xét nghiệm',
      categoryType: 'LAB',
      patientName: 'Nguyễn Minh Anh',
      doctor: 'TS. BS. Trần Minh Quân',
      examDate: '02/06/2025',
      examTime: '09:12',
      sampleTime: '02/06/2025 · 08:15',
      progress: 'Hoàn tất · 24 chỉ số',
      syncTime: 'Đồng bộ · 10:42',
      statusBadge: 'Bình thường',
      statusTone: 'success',
      hasAlert: false,
      hasDicom: false,
      aiSummary: 'Các dòng hồng cầu, bạch cầu và tiểu cầu nằm trong ngưỡng tham chiếu bình thường.',
      indicators: [
        { name: 'Hemoglobin (HGB)', sample: 'Máu toàn phần', value: '139 g/L', ref: '120–160', statusLabel: 'Bình thường', tone: 'success' },
        { name: 'Số lượng hồng cầu (RBC)', sample: 'Máu toàn phần', value: '4.62 T/L', ref: '3.8–5.2', statusLabel: 'Bình thường', tone: 'success' },
        { name: 'Số lượng bạch cầu (WBC)', sample: 'Máu toàn phần', value: '6.8 G/L', ref: '4.0–10.0', statusLabel: 'Bình thường', tone: 'success' },
        { name: 'Số lượng tiểu cầu (PLT)', sample: 'Máu toàn phần', value: '248 G/L', ref: '150–450', statusLabel: 'Bình thường', tone: 'success' },
      ],
      reportIndicators: [
        { name: 'Hemoglobin (HGB)', value: '139 g/L', ref: '120–160', evalLabel: 'Bình thường', tone: 'success' },
        { name: 'Số lượng hồng cầu (RBC)', value: '4.62 T/L', ref: '3.8–5.2', evalLabel: 'Bình thường', tone: 'success' },
        { name: 'Số lượng bạch cầu (WBC)', value: '6.8 G/L', ref: '4.0–10.0', evalLabel: 'Bình thường', tone: 'success' },
        { name: 'Số lượng tiểu cầu (PLT)', value: '248 G/L', ref: '150–450', evalLabel: 'Bình thường', tone: 'success' },
      ],
    },
    {
      id: 'CT-250528-044',
      title: 'CT ổ bụng có cản quang',
      department: 'Chẩn đoán hình ảnh · PACS',
      categoryType: 'DICOM',
      patientName: 'Nguyễn Minh Anh',
      doctor: 'BS. CKI. Nguyễn Quốc Huy',
      examDate: '28/05/2025',
      examTime: '09:12',
      sampleTime: '28/05/2025 · 09:12',
      progress: 'Hoàn tất',
      syncTime: 'Đồng bộ · 10:42',
      statusBadge: 'Bình thường',
      statusTone: 'success',
      hasAlert: false,
      hasDicom: true,
      studyInfo: {
        studyUid: 'CT-250528-044',
        captureDate: '28/05/2025 · 09:12',
        modality: 'CT · Cắt lớp vi tính',
        region: 'Ổ bụng có cản quang',
        seriesCount: '1 series · 2 ảnh',
        syncText: 'Đồng bộ gần nhất 10:40:12 · Kết nối ổn định',
        series: [
          { code: '01', label: 'Axial · Đang xem', image: xrayChestImg, windowLabel: 'Axial · Cửa sổ mô mềm', defaultBrightness: 50, defaultContrast: 60 },
          { code: '02', label: 'Coronal', image: xrayChestImg, windowLabel: 'Coronal · Tái tạo 3D', defaultBrightness: 52, defaultContrast: 64 },
        ],
      },
      aiSummary: 'Nhu mô gan, lách, tụy, thận hai bên đồng nhất. Không thấy dịch tự do hay khối bất thường trong ổ bụng.',
      indicators: [
        { name: 'Gan & đường mật', sample: 'CT Cản quang', value: 'Đồng nhất', ref: 'Không khối khu trú', statusLabel: 'Bình thường', tone: 'success' },
        { name: 'Thận hai bên', sample: 'CT Cản quang', value: 'Không sỏi', ref: 'Đài bể thận không giãn', statusLabel: 'Bình thường', tone: 'success' },
      ],
      reportIndicators: [
        { name: 'Gan & đường mật', value: 'Đồng nhất', ref: 'Không khối khu trú', evalLabel: 'Bình thường', tone: 'success' },
        { name: 'Thận hai bên', value: 'Không sỏi', ref: 'Đài bể thận không giãn', evalLabel: 'Bình thường', tone: 'success' },
      ],
    },
    {
      id: 'XN-250520-105',
      title: 'Lipid máu',
      department: 'Khoa Xét nghiệm',
      categoryType: 'LAB',
      patientName: 'Nguyễn Minh Anh',
      doctor: 'BS. Nguyễn Hoàng',
      examDate: '20/05/2025',
      examTime: '09:12',
      sampleTime: '20/05/2025 · 08:30',
      progress: 'Hoàn tất · 6 chỉ số',
      syncTime: 'Đồng bộ · 10:42',
      statusBadge: 'Cần xem xét',
      statusTone: 'danger',
      hasAlert: true,
      hasDicom: false,
      alertBanner: {
        title: 'Cần xem xét · Triglyceride và LDL-C vượt ngưỡng tham chiếu',
        description: 'Triglyceride 2.45 mmol/L và LDL-C 3.8 mmol/L cao hơn ngưỡng khuyến nghị. Nên trao đổi với bác sĩ về chế độ dinh dưỡng.',
        badge: 'CẦN XEM XÉT',
      },
      aiSummary: 'Chỉ số mỡ máu Triglyceride và LDL-C cao hơn ngưỡng chuẩn. Cần theo dõi thêm và điều chỉnh chế độ ăn giảm chất béo bão hòa.',
      indicators: [
        { name: 'Triglyceride', sample: 'Huyết thanh', value: '2.45 mmol/L', ref: '0.46–1.88', statusLabel: 'Cao', tone: 'danger' },
        { name: 'LDL-C', sample: 'Huyết thanh', value: '3.8 mmol/L', ref: '< 3.4', statusLabel: 'Cao', tone: 'warning' },
        { name: 'HDL-C', sample: 'Huyết thanh', value: '1.15 mmol/L', ref: '> 1.0', statusLabel: 'Bình thường', tone: 'success' },
        { name: 'Cholesterol toàn phần', sample: 'Huyết thanh', value: '5.5 mmol/L', ref: '< 5.2', statusLabel: 'Cao nhẹ', tone: 'warning' },
      ],
      reportIndicators: [
        { name: 'Triglyceride', value: '2.45 mmol/L', ref: '0.46–1.88', evalLabel: 'Cao', tone: 'danger' },
        { name: 'LDL-C', value: '3.8 mmol/L', ref: '< 3.4', evalLabel: 'Cao', tone: 'warning' },
        { name: 'HDL-C', value: '1.15 mmol/L', ref: '> 1.0', evalLabel: 'Bình thường', tone: 'success' },
        { name: 'Cholesterol toàn phần', value: '5.5 mmol/L', ref: '< 5.2', evalLabel: 'Cao nhẹ', tone: 'warning' },
      ],
    },
    {
      id: 'XN-250510-089',
      title: 'Chức năng gan thận (AST, ALT, Creatinine)',
      department: 'Khoa Xét nghiệm',
      categoryType: 'LAB',
      patientName: 'Nguyễn Minh Anh',
      doctor: 'TS. BS. Trần Minh Quân',
      examDate: '10/05/2025',
      examTime: '08:40',
      sampleTime: '10/05/2025 · 08:10',
      progress: 'Hoàn tất · 4 chỉ số',
      syncTime: 'Đồng bộ · 10:42',
      statusBadge: 'Bình thường',
      statusTone: 'success',
      hasAlert: false,
      hasDicom: false,
      aiSummary: 'Men gan AST, ALT và chức năng thận Ure, Creatinine đều trong giới hạn bình thường.',
      indicators: [
        { name: 'AST (SGOT)', sample: 'Huyết thanh', value: '24 U/L', ref: '10–37', statusLabel: 'Bình thường', tone: 'success' },
        { name: 'ALT (SGPT)', sample: 'Huyết thanh', value: '28 U/L', ref: '10–40', statusLabel: 'Bình thường', tone: 'success' },
        { name: 'Creatinine', sample: 'Huyết thanh', value: '72 µmol/L', ref: '44–97', statusLabel: 'Bình thường', tone: 'success' },
      ],
      reportIndicators: [
        { name: 'AST (SGOT)', value: '24 U/L', ref: '10–37', evalLabel: 'Bình thường', tone: 'success' },
        { name: 'ALT (SGPT)', value: '28 U/L', ref: '10–40', evalLabel: 'Bình thường', tone: 'success' },
        { name: 'Creatinine', value: '72 µmol/L', ref: '44–97', evalLabel: 'Bình thường', tone: 'success' },
      ],
    },
    {
      id: 'SA-250422-019',
      title: 'Siêu âm Doppler tuyến giáp',
      department: 'Chẩn đoán hình ảnh · PACS',
      categoryType: 'DICOM',
      patientName: 'Nguyễn Minh Anh',
      doctor: 'BS. CKI. Nguyễn Quốc Huy',
      examDate: '22/04/2025',
      examTime: '10:05',
      sampleTime: '22/04/2025 · 10:05',
      progress: 'Bác sĩ đã duyệt',
      syncTime: 'Đồng bộ · 10:42',
      statusBadge: 'Ảnh DICOM',
      statusTone: 'info',
      hasAlert: false,
      hasDicom: true,
      studyInfo: {
        studyUid: 'SA-250422-019',
        captureDate: '22/04/2025 · 10:05',
        modality: 'US · Siêu âm',
        region: 'Tuyến giáp hai thùy',
        seriesCount: '1 series · 2 ảnh',
        syncText: 'Đồng bộ gần nhất 10:40:12 · Kết nối ổn định',
        series: [
          { code: '01', label: 'Thùy phải · Đang xem', image: xrayChestImg, windowLabel: 'Doppler màu tuyến giáp', defaultBrightness: 50, defaultContrast: 60 },
          { code: '02', label: 'Thùy trái', image: xrayChestImg, windowLabel: 'Doppler màu tuyến giáp', defaultBrightness: 50, defaultContrast: 60 },
        ],
      },
      aiSummary: 'Tuyến giáp kích thước bình thường, nhu mô đồng nhất, không có nhân giáp bất thường.',
      indicators: [
        { name: 'Thùy phải & thùy trái', sample: 'Siêu âm Doppler', value: 'Đồng nhất', ref: 'Không nhân giáp', statusLabel: 'Bình thường', tone: 'success' },
      ],
      reportIndicators: [
        { name: 'Thùy phải & thùy trái', value: 'Đồng nhất', ref: 'Không nhân giáp', evalLabel: 'Bình thường', tone: 'success' },
      ],
    },
    {
      id: 'XN-250405-011',
      title: 'Tổng phân tích nước tiểu 10 thông số',
      department: 'Khoa Xét nghiệm',
      categoryType: 'LAB',
      patientName: 'Nguyễn Minh Anh',
      doctor: 'BS. Nguyễn Hoàng',
      examDate: '05/04/2025',
      examTime: '08:20',
      sampleTime: '05/04/2025 · 08:00',
      progress: 'Hoàn tất · 10 chỉ số',
      syncTime: 'Đồng bộ · 10:42',
      statusBadge: 'Bình thường',
      statusTone: 'success',
      hasAlert: false,
      hasDicom: false,
      aiSummary: 'Các thông số nước tiểu âm tính, không ghi nhận đường niệu hay protein niệu.',
      indicators: [
        { name: 'Glucose niệu', sample: 'Nước tiểu', value: 'Âm tính', ref: 'Âm tính', statusLabel: 'Bình thường', tone: 'success' },
        { name: 'Protein niệu', sample: 'Nước tiểu', value: 'Âm tính', ref: 'Âm tính', statusLabel: 'Bình thường', tone: 'success' },
        { name: 'pH nước tiểu', sample: 'Nước tiểu', value: '6.0', ref: '5.0–7.5', statusLabel: 'Bình thường', tone: 'success' },
      ],
      reportIndicators: [
        { name: 'Glucose niệu', value: 'Âm tính', ref: 'Âm tính', evalLabel: 'Bình thường', tone: 'success' },
        { name: 'Protein niệu', value: 'Âm tính', ref: 'Âm tính', evalLabel: 'Bình thường', tone: 'success' },
        { name: 'pH nước tiểu', value: '6.0', ref: '5.0–7.5', evalLabel: 'Bình thường', tone: 'success' },
      ],
    },
  ],
};

/**
 * Chuyển đổi dữ liệu bệnh nhân từ Backend API / mockLabData (BN2026-089...)
 * sang cấu trúc chuẩn để hiển thị đồng bộ trên tất cả các màn hình Figma.
 */
export function buildPortalDatasetFromPatient(rawPatient) {
  if (!rawPatient) return FIGMA_DEFAULT_PATIENT;
  if (rawPatient.patientId === 'PID-0084-2519') return FIGMA_DEFAULT_PATIENT;

  const fullName = rawPatient.fullName || 'Nguyễn Minh Anh';
  const words = fullName.trim().split(/\s+/);
  const shortName = words.slice(-2).join(' ');
  const initials = words.length >= 2
    ? `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase()
    : fullName.slice(0, 2).toUpperCase();

  const labCategories = (rawPatient.categories || []).filter((c) => c.id !== 'imaging');
  const imagingCategory = (rawPatient.categories || []).find((c) => c.id === 'imaging');

  const mappedResults = labCategories.map((cat, idx) => {
    const abnormal = (cat.results || []).filter((r) => r.status && r.status !== 'NORMAL');
    const firstAlert = abnormal[0];
    const hasHigh = abnormal.some((r) => r.status === 'HIGH');
    const orderCode = `${rawPatient.orderId || 'XN-250608'}-${String(idx + 1).padStart(2, '0')}`;

    return {
      id: orderCode,
      title: cat.name.split('(')[0].trim(),
      department: cat.code === 'SH' ? 'Nội tiết · Sinh hóa' : 'Khoa Xét nghiệm',
      categoryType: 'LAB',
      patientName: fullName,
      doctor: rawPatient.reviewerDoctor || rawPatient.doctorName || 'BS. Nguyễn Hoàng',
      examDate: (rawPatient.completedTime || rawPatient.samplingTime || '19/11/2026').split(' ').pop(),
      examTime: (rawPatient.completedTime || rawPatient.samplingTime || '09:30').split(' ')[0],
      sampleTime: rawPatient.samplingTime || '08:42',
      progress: rawPatient.currentStatus === 'PROCESSING' ? 'Đang phân tích' : `Hoàn tất · ${(cat.results || []).length} chỉ số`,
      syncTime: 'Đồng bộ · 10:42',
      statusBadge: abnormal.length === 0 ? 'Bình thường' : hasHigh ? 'Cần xem xét' : 'Cao nhẹ',
      statusTone: abnormal.length === 0 ? 'success' : hasHigh ? 'danger' : 'warning',
      hasAlert: abnormal.length > 0,
      hasDicom: Boolean(imagingCategory?.results?.length),
      relatedStudyId: imagingCategory?.results?.length ? `${rawPatient.patientId}-IMG-01` : null,
      alertBanner: firstAlert
        ? {
            title: `Cần lưu ý · ${firstAlert.name} ngoài ngưỡng tham chiếu`,
            description: `Kết quả ${firstAlert.value} ${firstAlert.unit || ''} so với khoảng ${firstAlert.ref}. Chỉ số cần được bác sĩ đánh giá cùng bệnh sử.`,
            badge: 'THEO DÕI',
          }
        : null,
      aiSummary:
        rawPatient.riskSummary?.keyFindings?.[0]?.detail ||
        'Các chỉ số xét nghiệm đã được đồng bộ từ hệ thống LIS và sẵn sàng trao đổi cùng bác sĩ.',
      indicators: (cat.results || []).map((r) => ({
        name: r.name,
        sample: cat.code === 'SH' ? 'Huyết thanh' : 'Máu toàn phần',
        value: `${r.value} ${r.unit || ''}`.trim(),
        ref: r.ref,
        statusLabel: r.status === 'NORMAL' ? 'Bình thường' : r.status === 'LOW' ? 'Thấp' : 'Cao',
        tone: r.status === 'NORMAL' ? 'success' : r.status === 'HIGH' ? 'warning' : 'danger',
      })),
      reportIndicators: (cat.results || []).slice(0, 6).map((r) => ({
        name: r.name,
        value: `${r.value} ${r.unit || ''}`.trim(),
        ref: r.ref,
        evalLabel: r.status === 'NORMAL' ? 'Bình thường' : r.status === 'LOW' ? 'Thấp' : 'Cao',
        tone: r.status === 'NORMAL' ? 'success' : r.status === 'HIGH' ? 'warning' : 'danger',
      })),
    };
  });

  if (imagingCategory?.results?.length) {
    imagingCategory.results.forEach((img, idx) => {
      mappedResults.push({
        id: `${rawPatient.patientId}-IMG-0${idx + 1}`,
        title: img.title,
        department: 'Chẩn đoán hình ảnh · PACS',
        categoryType: 'DICOM',
        patientName: fullName,
        doctor: img.radiologist || 'BS. CKI. Nguyễn Quốc Huy',
        examDate: (img.performedTime || '19/11/2026').split(' ').pop(),
        examTime: (img.performedTime || '08:15').split(' ')[0],
        sampleTime: img.performedTime || '08:15 19/11/2026',
        progress: 'Bác sĩ đã duyệt',
        syncTime: 'Đồng bộ · 10:42',
        statusBadge: 'Ảnh DICOM',
        statusTone: 'info',
        hasAlert: false,
        hasDicom: true,
        studyInfo: {
          studyUid: `${rawPatient.patientId}-IMG-0${idx + 1}`,
          captureDate: img.performedTime || '19/11/2026 · 08:15',
          modality: img.type === 'XRAY' ? 'DX · X-quang' : 'US · Siêu âm',
          region: img.title,
          seriesCount: '1 series · 2 ảnh',
          syncText: 'Đồng bộ gần nhất 10:40:12 · Kết nối ổn định',
          series: [
            { code: '01', label: 'PA · Đang xem', image: xrayChestImg, windowLabel: 'PA · Cửa sổ phổi', defaultBrightness: 50, defaultContrast: 60 },
            { code: '02', label: 'Phim bên', image: xrayChestImg, windowLabel: 'Lateral · Cửa sổ trung thất', defaultBrightness: 54, defaultContrast: 68 },
          ],
        },
        aiSummary: img.conclusion || img.description,
        indicators: [
          {
            name: img.title,
            sample: img.type === 'XRAY' ? 'X-quang DR' : 'Siêu âm Doppler',
            value: img.conclusion || 'Đã có kết luận',
            ref: 'Đánh giá CĐHA',
            statusLabel: img.conclusion?.toLowerCase().includes('nhiễm mỡ') ? 'Theo dõi' : 'Bình thường',
            tone: img.conclusion?.toLowerCase().includes('nhiễm mỡ') ? 'warning' : 'success',
          },
        ],
        reportIndicators: [
          {
            name: img.title,
            value: img.conclusion || 'Bình thường',
            ref: 'Đánh giá CĐHA',
            evalLabel: img.conclusion?.toLowerCase().includes('nhiễm mỡ') ? 'Theo dõi' : 'Bình thường',
            tone: img.conclusion?.toLowerCase().includes('nhiễm mỡ') ? 'warning' : 'success',
          },
        ],
      });
    });
  }

  const allResults = mappedResults.length > 0 ? mappedResults : FIGMA_DEFAULT_PATIENT.results;
  const activeStep = rawPatient.currentStatus === 'COMPLETED' ? 5 : rawPatient.currentStatus === 'PROCESSING' ? 3 : 2;

  return {
    ...FIGMA_DEFAULT_PATIENT,
    patientId: rawPatient.patientId,
    fullName,
    shortName,
    initials,
    gender: rawPatient.gender || 'Nam',
    age: rawPatient.age || 35,
    phone: rawPatient.phone || '0912345678',
    nationalId: rawPatient.nationalId || '079074001234',
    insuranceNumber: rawPatient.insuranceNumber || 'GD 4 79 79 21589341',
    address: rawPatient.address || 'TP. Hồ Chí Minh',
    latestOrder: {
      id: rawPatient.orderId || allResults[0].id,
      title: allResults[0].title,
      date: allResults[0].examDate,
      indicatorCount: allResults[0].indicators.length,
      department: allResults[0].department,
      targetResultId: allResults[0].id,
    },
    sampleTracking: {
      ...FIGMA_DEFAULT_PATIENT.sampleTracking,
      sampleCode: rawPatient.sampleCode || rawPatient.orderId || 'MAU-882910',
      indication: rawPatient.clinicalDiagnosis || 'Xét nghiệm tổng quát',
      receivedAt: rawPatient.receivedLabTime || '08:05',
      currentStep: activeStep,
      stepSummary:
        activeStep === 5
          ? 'Bước 5/5 · Đã hoàn tất & duyệt'
          : `Bước ${activeStep}/5 · Đang phân tích`,
      steps: FIGMA_DEFAULT_PATIENT.sampleTracking.steps.map((s) => ({
        ...s,
        status: s.id < activeStep ? 'done' : s.id === activeStep ? 'active' : 'pending',
      })),
    },
    results: allResults,
    rawPatient,
  };
}

export function resolveInitialPatient(authUser) {
  if (authUser?.patientId && mockPatients[authUser.patientId]) {
    return buildPortalDatasetFromPatient(mockPatients[authUser.patientId]);
  }
  return FIGMA_DEFAULT_PATIENT;
}

/**
 * Dữ liệu màn hình Dashboard · Cận lâm sàng & vận hành (Screen 9 trên Figma)
 */
export const OPERATIONS_DASHBOARD_DATA = {
  operatorName: 'Nguyễn Hải · Quản trị',
  lastUpdated: '12/06/2025 · 10:42',
  lastSyncTime: '10:42:18',
  kpis: [
    {
      id: 'processing',
      value: '128',
      title: 'Mẫu đang xử lý',
      subtitle: '+12% so với hôm qua',
      tone: 'blue',
    },
    {
      id: 'pending-review',
      value: '42',
      title: 'Chờ bác sĩ duyệt',
      subtitle: '9 mẫu quá 30 phút',
      tone: 'warning',
    },
    {
      id: 'alerts',
      value: '06',
      title: 'Cảnh báo rủi ro',
      subtitle: '2 cảnh báo mức cao',
      tone: 'danger',
    },
    {
      id: 'sla',
      value: '98.7%',
      title: 'Đạt SLA trả kết quả',
      subtitle: 'Thời gian trung bình 42 phút',
      tone: 'success',
    },
  ],
  sampleQueue: [
    {
      code: 'XN-250612-018',
      date: '12/06/2025',
      patient: 'Nguyễn Minh Anh',
      test: 'HbA1c · Nội tiết',
      stepsDone: 3,
      status: 'Đang phân tích',
      statusTone: 'blue',
      syncTime: '10:42 · Đồng bộ',
    },
    {
      code: 'XN-250612-017',
      date: '12/06/2025',
      patient: 'Lê Hoàng Nam',
      test: 'CT ngực · CĐHA',
      stepsDone: 4,
      status: 'Bác sĩ duyệt',
      statusTone: 'warning',
      syncTime: '10:39 · Đồng bộ',
    },
    {
      code: 'XN-250612-016',
      date: '12/06/2025',
      patient: 'Trần Thu Hà',
      test: 'Công thức máu',
      stepsDone: 1,
      status: 'Chờ lấy mẫu',
      statusTone: 'blue',
      syncTime: '10:36 · Đồng bộ',
    },
    {
      code: 'XN-250612-015',
      date: '12/06/2025',
      patient: 'Phạm Gia Bảo',
      test: 'Glucose · Nội tiết',
      stepsDone: 5,
      status: 'Hoàn tất',
      statusTone: 'success',
      syncTime: '10:31 · Đồng bộ',
    },
    {
      code: 'XN-250612-014',
      date: '12/06/2025',
      patient: 'Vũ Thanh Bình',
      test: 'X-quang ngực',
      stepsDone: 3,
      status: 'Đang phân tích',
      statusTone: 'blue',
      syncTime: '10:28 · Đồng bộ',
    },
  ],
  riskAlerts: [
    {
      level: 'Ưu tiên cao',
      time: '10:42',
      subject: 'PID-0084-2519 · HbA1c',
      detail: '6.4% · vượt ngưỡng tham chiếu',
      tone: 'danger',
    },
    {
      level: 'Cần xem xét',
      time: '10:42',
      subject: 'PID-0041-1208 · Kali',
      detail: '5.8 mmol/L · chờ bác sĩ duyệt',
      tone: 'warning',
    },
    {
      level: 'Đang xử lý',
      time: '10:42',
      subject: 'PID-0307-0112 · Troponin',
      detail: 'Tăng nhẹ · đã thông báo khoa',
      tone: 'warning',
    },
    {
      level: 'Đã xử lý',
      time: '10:42',
      subject: 'PID-0109-2230 · Glucose',
      detail: 'Đã xác nhận và ghi nhận',
      tone: 'success',
    },
  ],
  services: [
    { name: 'API Gateway', meta: 'Đang hoạt động · 99.98% uptime · 42 ms', ok: true },
    { name: 'MySQL · Cơ sở dữ liệu', meta: 'Đang hoạt động · ổn định · 18 ms', ok: true },
    { name: 'Redis · Hàng đợi', meta: 'Đang hoạt động · đồng bộ · 6 ms', ok: true },
  ],
};
