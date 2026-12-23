import type { ProfileData } from '../types';

/**
 * Hồ sơ cá nhân tổng hợp từ file HTML và các CV trong workspace.
 * Chỉnh sửa trực tiếp file này để cập nhật thông tin trên toàn trang.
 */
export const profile: ProfileData = {
  name: 'Nguyễn Cảnh Tín',
  displayName: 'Canh Tin Nguyen',
  username: 'nguyencanhtin',
  hostname: 'github.io',
  domain: 'https://nguyencanhtin.github.io',
  email: 'nguyencanhtin@gmail.com',
  phone: '(+84) 37 3666 456',
  location: {
    vi: 'Hà Nội, Việt Nam',
    en: 'Hanoi, Vietnam',
  },
  availability: {
    vi: 'Sẵn sàng trao đổi vai trò lãnh đạo ERP & nghiên cứu',
    en: 'Open to ERP leadership & research collaboration',
  },
  tagline: {
    vi: 'Quản lý ERP & Chuyên gia Tư vấn SAP (S/4HANA · Ariba · SuccessFactors)',
    en: 'ERP Manager & Senior SAP Consultant (S/4HANA · Ariba · SuccessFactors)',
  },
  heroHeadline: {
    vi: 'Thúc đẩy chuyển đổi ERP — biến sự phức tạp của doanh nghiệp thành sự vận hành rõ ràng.',
    en: 'Driving ERP transformation — turning enterprise complexity into operational clarity.',
  },
  bio: [
    {
      vi: 'Trong gần một thập kỷ qua, tôi quản lý vận hành ERP và dẫn dắt các nhóm đa chức năng trong các chương trình SAP trọn vòng đời — từ chiến lược, blueprint, thiết kế giải pháp cho đến go-live, tích hợp và tối ưu hóa liên tục.',
      en: 'Over nearly a decade, I have led ERP operations and cross-functional teams across full-lifecycle SAP programs — from strategy and blueprint design through go-live, integration, and continuous optimization.',
    },
    {
      vi: 'Tôi kết nối giữa logistics, mua hàng và nhân sự: giám sát tích hợp Ariba ↔ ECC/S/4HANA qua CIG & PI/PO, chuẩn hóa quy trình MM/SD/WM/EWM/PS trong sản xuất, năng lượng, bán lẻ và triển khai các luồng SuccessFactors RCM/ONB mang lại giá trị thực.',
      en: 'I bridge logistics, procurement, and HR: overseeing Ariba ↔ ECC/S/4HANA integration via CIG & PI/PO, standardizing MM/SD/WM/EWM/PS across manufacturing, energy, and retail, and delivering practical SuccessFactors RCM/ONB workflows.',
    },
  ],
  certifications: [
    {
      vi: 'SAP Certified Application Associate — SAP S/4HANA Sourcing and Procurement',
      en: 'SAP Certified Application Associate — SAP S/4HANA Sourcing and Procurement',
    },
    {
      vi: 'Diplôme DELF B2 (CEFR) — Chứng chỉ Tiếng Pháp chuyên môn',
      en: 'Diplôme DELF B2 (CEFR) — Advanced French Certification',
    },
  ],
  languages: [
    {
      vi: 'Tiếng Việt (Bản ngữ)',
      en: 'Vietnamese (Native)',
    },
    {
      vi: 'Tiếng Anh (Thành thạo công việc)',
      en: 'English (Fluent / Professional)',
    },
    {
      vi: 'Tiếng Pháp (Nâng cao — DELF B2)',
      en: 'French (Advanced — DELF B2)',
    },
  ],
  researchInterests: [
    {
      vi: 'Kiến trúc tích hợp SAP Ariba ↔ ECC / S/4HANA qua CIG và PI/PO',
      en: 'SAP Ariba ↔ ECC / S/4HANA integration architecture via CIG & PI/PO',
    },
    {
      vi: 'Quản trị vận hành AMS, tối ưu SLA và xử lý sự cố gốc rễ (RCA)',
      en: 'AMS operations governance, SLA optimization, and root-cause analysis',
    },
    {
      vi: 'Chuẩn hóa dữ liệu chủ (MDG), di trú dữ liệu và đối chiếu chéo liên phân hệ',
      en: 'Master data governance (MDG), migration pipelines, and cross-module reconciliation',
    },
    {
      vi: 'Ứng dụng tự động hóa & AI hỗ trợ phân tích nghiệp vụ ERP',
      en: 'Automation and applied AI for ERP business analysis & documentation',
    },
  ],
  stats: [
    {
      value: '8+',
      label: {
        vi: 'Năm kinh nghiệm ERP & SAP',
        en: 'Years in ERP & SAP',
      },
    },
    {
      value: '10+',
      label: {
        vi: 'Dự án trọn vòng đời & AMS',
        en: 'Full-cycle & AMS projects',
      },
    },
    {
      value: '4',
      label: {
        vi: 'Nhóm giải pháp SAP cốt lõi',
        en: 'Core SAP product suites',
      },
    },
    {
      value: '3',
      label: {
        vi: 'Ngôn ngữ (Việt · Anh · Pháp)',
        en: 'Languages (VI · EN · FR)',
      },
    },
  ],
  expertise: [
    {
      index: '01',
      title: 'SAP S/4HANA',
      command: 'sap-core',
      items: [
        { vi: 'MM — Quản lý vật tư & Mua hàng', en: 'MM — Materials Management' },
        { vi: 'SD — Bán hàng & Phân phối', en: 'SD — Sales & Distribution' },
        { vi: 'WM / EWM — Quản lý kho', en: 'WM / EWM — Warehouse' },
        { vi: 'PS — Hệ thống Dự án', en: 'PS — Project System' },
      ],
      modules: ['MM', 'SD', 'WM/EWM', 'PS', 'FI/CO/FM'],
    },
    {
      index: '02',
      title: 'SAP Ariba',
      command: 'ariba',
      items: [
        { vi: 'SLP & Đánh giá rủi ro NCC', en: 'SLP & Supplier Risk' },
        { vi: 'Tìm nguồn (RFI / RFP / Đấu thầu)', en: 'Sourcing (RFI / RFP / Auctions)' },
        { vi: 'Quản lý hợp đồng', en: 'Contract Management' },
        { vi: 'Tích hợp CIG với ERP', en: 'CIG ERP Integration' },
      ],
      modules: ['SLP', 'Sourcing', 'Contracts', 'CIG'],
    },
    {
      index: '03',
      title: 'HR & SuccessFactors',
      command: 'hr-sf',
      items: [
        { vi: 'SuccessFactors Recruiting (RCM)', en: 'SuccessFactors Recruiting (RCM)' },
        { vi: 'SuccessFactors Onboarding 1.0 / 2.0', en: 'SuccessFactors Onboarding 1.0 / 2.0' },
        { vi: 'SAP HCM Quản lý thời gian', en: 'SAP HCM Time Management' },
        { vi: 'SAP HCM Tính lương', en: 'SAP HCM Payroll' },
      ],
      modules: ['RCM', 'ONB 2.0', 'HCM Time', 'Payroll'],
    },
    {
      index: '04',
      title: 'Integration & Ops',
      command: 'ops',
      items: [
        { vi: 'Tích hợp PI / PO & Giám sát CIG', en: 'PI / PO & CIG Monitoring' },
        { vi: 'MDG — Dữ liệu chủ doanh nghiệp', en: 'MDG — Master Data Governance' },
        { vi: 'Blueprint, Fit/Gap & FSD', en: 'Blueprint, Fit/Gap & FSD' },
        { vi: 'AMS, Rollout, UAT & Go-live', en: 'AMS, Rollout, UAT & Go-live' },
      ],
      modules: ['PI/PO', 'MDG', 'AMS', 'Rollout'],
    },
  ],
  asciiBadge: [
    '   ____ _____ _   _ ',
    '  / ___|_   _| \\ | |',
    ' | |     | | |  \\| |',
    ' | |___  | | | |\\  |',
    '  \\____| |_| |_| \\_|',
  ],
  socials: [
    {
      label: 'Email',
      url: 'mailto:nguyencanhtin@gmail.com',
      handle: 'nguyencanhtin@gmail.com',
      icon: 'mail',
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/canh-tin-nguyen-23560a90',
      handle: 'in/canh-tin-nguyen',
      icon: 'linkedin',
    },
    {
      label: 'Phone',
      url: 'tel:+84373666456',
      handle: '(+84) 37 3666 456',
      icon: 'phone',
    },
    {
      label: 'Location',
      url: '#/#contact',
      handle: 'Hanoi, Vietnam',
      icon: 'globe',
    },
  ],
  skills: [
    {
      category: { vi: 'SAP Logistics & Core', en: 'SAP Logistics & Core' },
      command: 'sap-core',
      items: ['S/4HANA', 'ECC', 'MM', 'SD', 'WM / EWM', 'PS', 'PP', 'FI / CO / FM'],
    },
    {
      category: { vi: 'Procurement, HR & Integration', en: 'Procurement, HR & Integration' },
      command: 'cloud',
      items: ['SAP Ariba', 'SLP', 'Sourcing', 'Contracts', 'CIG', 'PI / PO', 'MDG', 'SuccessFactors', 'HCM'],
    },
    {
      category: { vi: 'Quản trị & Phương pháp', en: 'Delivery & Methods' },
      command: 'delivery',
      items: ['ERP Strategy', 'Fit/Gap Analysis', 'Blueprint & FSD', 'UAT & Training', 'Data Migration', 'AMS / SLA', 'Root Cause Analysis'],
    },
  ],
  projects: [
    {
      id: 'nsrp-ariba-ams',
      name: 'nsrp-ariba-integration',
      client: 'Nghi Son Refinery & Petrochemical',
      year: '2024 — Present',
      status: 'active',
      summary: {
        vi: 'Vận hành & hỗ trợ kỹ thuật SAP Ariba (SLP, Sourcing, Contract) tích hợp hai chiều với ECC qua PI/PO/CIG, cùng các phân hệ FI/CO/FM/MM/SD.',
        en: 'Technical support and operations for SAP Ariba (SLP, Sourcing, Contract) integrated with ECC via PI/PO/CIG alongside FI/CO/FM/MM/SD.',
      },
      tech: ['SAP Ariba', 'CIG', 'PI/PO', 'MM/SD', 'FI/CO/FM'],
    },
    {
      id: 'honda-vietnam-ams',
      name: 'honda-vn-sap-ams',
      client: 'Honda Vietnam (via FPT Software)',
      year: '2022 — Present',
      status: 'active',
      summary: {
        vi: 'Triển khai mở rộng (rollout), phân tích FSD và xử lý sự cố hàng ngày cho hệ thống SAP MM/SD/WM/EWM tại nhà sản xuất ô tô – xe máy hàng đầu.',
        en: 'AMS support, rollout delivery, FSD authoring, and root-cause troubleshooting across SAP MM/SD/WM/EWM for a leading automotive manufacturer.',
      },
      tech: ['SAP MM', 'SD', 'WM/EWM', 'AMS', 'FSD'],
    },
    {
      id: 'viettel-sap-transform',
      name: 'viettel-sap-transformation',
      client: 'Viettel Group (via KPMG)',
      year: '2020 — 2021',
      status: 'archived',
      summary: {
        vi: 'Tham gia chương trình chuyển đổi SAP quy mô tập đoàn: xây dựng blueprint, cấu hình giải pháp Ariba/PS, kiểm thử UAT và hỗ trợ Go-live.',
        en: 'Contributed to the group-wide SAP transformation: blueprinting, Ariba/PS configuration, UAT training, and go-live support.',
      },
      tech: ['S/4HANA PS', 'SAP Ariba', 'Blueprint', 'UAT'],
    },
  ],
  experience: [
    {
      period: '2025 — Present',
      role: {
        vi: 'Quản lý ERP (ERP Manager)',
        en: 'ERP Manager',
      },
      organization: 'Manufacturing Company',
      location: { vi: 'Hà Nội', en: 'Hanoi' },
      description: {
        vi: 'Hoạch định chiến lược ERP, điều phối đội ngũ đa chức năng và chuẩn hóa vận hành hệ thống doanh nghiệp.',
        en: 'Leading ERP strategy, cross-functional governance, and enterprise system operations.',
      },
      tags: ['ERP Strategy', 'Operations', 'Leadership'],
    },
    {
      period: '2024 — Present',
      role: {
        vi: 'Chuyên viên tư vấn SAP Ariba / MM / PS',
        en: 'SAP Ariba / MM / PS Consultant',
      },
      organization: 'Nghi Son Refinery & Petrochemical (NSRP)',
      location: { vi: 'Việt Nam', en: 'Vietnam' },
      description: {
        vi: 'Tích hợp Ariba ↔ ECC (PI/PO/CIG), vận hành SLP, quản lý rủi ro NCC, tìm nguồn & hợp đồng; hỗ trợ điều tra nguyên nhân gốc rễ và triển khai mini-project trọn vòng đời.',
        en: 'Ariba ↔ ECC integration (PI/PO/CIG), SLP, supplier risk, sourcing & contracts; root-cause analysis and end-to-end mini-project delivery across FI/CO/FM/MM/SD.',
      },
      tags: ['Ariba', 'CIG', 'PI/PO', 'MM/SD'],
    },
    {
      period: '2022 — Present',
      role: {
        vi: 'Chuyên viên tư vấn SAP MM / SD / EWM',
        en: 'SAP MM / SD / EWM Consultant',
      },
      organization: 'FPT Software',
      location: { vi: 'Hà Nội', en: 'Hanoi' },
      description: {
        vi: 'AMS và rollout cho Honda Vietnam (MM/SD/WM/EWM); tham gia dự án SK Group HCM (Quản lý thời gian & Tính lương).',
        en: 'AMS and rollout for Honda Vietnam (MM/SD/WM/EWM); supported SK Group HCM (Time & Payroll).',
      },
      tags: ['MM/SD', 'WM/EWM', 'HCM'],
    },
    {
      period: '2022',
      role: {
        vi: 'Chuyên viên tư vấn SAP MM / SD',
        en: 'SAP MM / SD Consultant',
      },
      organization: 'Redsun ITI',
      location: { vi: 'Hà Nội', en: 'Hanoi' },
      description: {
        vi: 'Dự án AMS và triển khai mở rộng hệ thống SAP Logistics (MM/SD/PP) cho tập đoàn F&B.',
        en: 'AMS support and rollout projects for SAP Logistics (MM/SD/PP) in a leading F&B group.',
      },
      tags: ['MM', 'SD', 'AMS'],
    },
    {
      period: '2021 — 2022',
      role: {
        vi: 'Chuyên viên tư vấn SAP SuccessFactors',
        en: 'SAP SuccessFactors Consultant',
      },
      organization: 'HR Path Vietnam',
      location: { vi: 'Hà Nội', en: 'Hanoi' },
      description: {
        vi: 'Triển khai trọn vòng đời phân hệ Tuyển dụng (RCM) và Onboarding 2.0 cho Techcombank.',
        en: 'Full-cycle implementation of Recruiting (RCM) and Onboarding 2.0 for Techcombank.',
      },
      tags: ['SuccessFactors', 'RCM', 'ONB 2.0'],
    },
    {
      period: '2020 — 2021',
      role: {
        vi: 'Chuyên viên tư vấn SAP PS / Ariba',
        en: 'SAP PS / Ariba Consultant',
      },
      organization: 'KPMG Vietnam',
      location: { vi: 'Hà Nội', en: 'Hanoi' },
      description: {
        vi: 'Tư vấn và triển khai Hệ thống Dự án S/4HANA & Ariba cho Chương trình Chuyển đổi SAP của Tập đoàn Viettel.',
        en: 'Consulting and implementation of S/4HANA Project System & Ariba for the Viettel Group SAP Transformation Project.',
      },
      tags: ['S/4HANA PS', 'Ariba', 'Transformation'],
    },
    {
      period: '2016 — 2020',
      role: {
        vi: 'Chuyên viên tư vấn SAP PS / MM',
        en: 'SAP PS / MM Consultant',
      },
      organization: 'FPT Information System',
      location: { vi: 'Hà Nội / Bangladesh', en: 'Hanoi / Bangladesh' },
      description: {
        vi: 'Triển khai ERP/EAM quốc tế cho Công ty Truyền tải Khí (GTCL) & Công ty Phát điện Bangladesh (EGCB).',
        en: 'International ERP/EAM implementations for Gas Transmission Company Limited (GTCL) & Electricity Generation Company of Bangladesh (EGCB).',
      },
      tags: ['SAP PS', 'MM', 'EAM', 'Energy'],
    },
  ],
  education: [
    {
      period: '2014 — 2016',
      role: {
        vi: 'Thạc sĩ — Quản lý Hành chính Công & Lãnh thổ',
        en: 'Master — Management of Public Administrations & Territories',
      },
      organization: 'Aix-Marseille University — IMPGT',
      location: { vi: 'Pháp', en: 'France' },
      description: {
        vi: 'Đào tạo chuyên sâu về quản trị tổ chức, điều hành và ra quyết định công.',
        en: 'Focused on public governance, organizational management, and strategic decision-making.',
      },
    },
    {
      period: '2013 — 2014',
      role: {
        vi: 'Thạc sĩ — Thương mại, Quyết định & Quản lý Rủi ro, Chất lượng',
        en: 'Master — Commerce, Decision & Risk/Quality Engineering',
      },
      organization: 'Aix-Marseille University',
      location: { vi: 'Pháp', en: 'France' },
      description: {
        vi: 'Chuyên ngành: Quản lý rủi ro, chất lượng và kỹ thuật ra quyết định.',
        en: 'Specialization: Management of Risk, Quality, and Decision Engineering.',
      },
    },
    {
      period: '2009 — 2013',
      role: {
        vi: 'Cử nhân — Quản trị Kinh doanh (Hệ Pháp ngữ AUF)',
        en: 'B.A. — Business Administration (AUF Francophone Program)',
      },
      organization: 'Vietnam Commercial University (TMU)',
      location: { vi: 'Hà Nội', en: 'Hanoi' },
      description: {
        vi: 'Chương trình hợp tác khối Đại học Pháp ngữ (Agence Universitaire de la Francophonie).',
        en: 'University Agency of the Francophonie (AUF) business management specialization.',
      },
    },
  ],
};
