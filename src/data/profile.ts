import type { ProfileData } from '../types';

/**
 * Hồ sơ cá nhân: Quản lý Hệ thống Doanh nghiệp, Vận hành Sản xuất (ERP/MES),
 * Tích hợp Đa nền tảng (Cloud ↔ On-Premise) & Ứng dụng AI trong Vận hành.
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
    vi: 'Sẵn sàng trao đổi quản trị hệ thống, sản xuất (ERP/MES) & AI ứng dụng',
    en: 'Open to enterprise systems leadership, ERP/MES & applied AI collaboration',
  },
  tagline: {
    vi: 'Quản lý ERP & Hệ thống Sản xuất (MES) · Tích hợp Đa nền tảng (Cloud ↔ On-Prem) · AI Vận hành',
    en: 'ERP & Manufacturing Systems Manager (MES) · Hybrid Integration (Cloud ↔ On-Prem) · Applied AI',
  },
  heroHeadline: {
    vi: 'Kết nối AI, Sản xuất, MES & ERP thành một kiến trúc vận hành thống nhất từ Cloud đến On-Premise.',
    en: 'Unifying AI, Manufacturing, MES & ERP into resilient operations from Cloud to On-Premise.',
  },
  bio: [
    {
      vi: 'Với hơn 8 năm quản lý vận hành và triển khai các hệ thống doanh nghiệp quy mô lớn trong sản xuất, năng lượng, viễn thông và bán lẻ, tôi tập trung giải quyết bài toán cốt lõi: kết nối liền mạch nhiều hệ thống (ERP, MES, WMS, Mua hàng, Nhân sự, Báo cáo quản trị) trên cả hạ tầng Cloud lẫn On-Premise.',
      en: 'With 8+ years leading enterprise system operations and implementations across manufacturing, energy, telecom, and retail, I focus on a core challenge: seamlessly connecting ERP, MES, WMS, Procurement, HR, and Analytics across both Cloud and On-Premise environments.',
    },
    {
      vi: 'Tôi kết hợp kinh nghiệm quản trị quy trình sản xuất & chuỗi cung ứng (SAP S/4HANA/ECC, Ariba, SuccessFactors, MM/SD/PP/WM/EWM/PS) với kiến trúc tích hợp đa nền tảng (PI/PO, CIG, API/Middleware, ETL) và các giải pháp AI/tự động hóa thực dụng để giảm thao tác thủ công, chuẩn hóa dữ liệu theo thời gian thực và nâng cao chất lượng ra quyết định vận hành.',
      en: 'I combine deep operations & supply chain expertise (SAP S/4HANA/ECC, Ariba, SuccessFactors, MM/SD/PP/WM/EWM/PS) with hybrid integration architecture (PI/PO, CIG, APIs/Middleware, ETL) and pragmatic AI automation to eliminate manual bottlenecks, align real-time data, and sharpen operational decisions.',
    },
  ],
  certifications: [
    {
      vi: 'SAP Certified Application Associate — S/4HANA Sourcing and Procurement',
      en: 'SAP Certified Application Associate — S/4HANA Sourcing and Procurement',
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
      vi: 'Ứng dụng AI, AI Agent & tự động hóa quy trình trong sản xuất và vận hành doanh nghiệp',
      en: 'Applied AI, AI agents, and workflow automation for manufacturing and operations',
    },
    {
      vi: 'Kiến trúc tích hợp đa hệ thống sản xuất: ERP ↔ MES ↔ WMS ↔ QMS ↔ EAM',
      en: 'Multi-system manufacturing integration: ERP ↔ MES ↔ WMS ↔ QMS ↔ EAM',
    },
    {
      vi: 'Kết nối lai Cloud ↔ On-Premise (SaaS, API/Webhook, PI/PO, CIG, ETL & Data Sync)',
      en: 'Hybrid Cloud ↔ On-Premise architectures (SaaS, APIs/Webhooks, PI/PO, CIG, ETL & sync)',
    },
    {
      vi: 'Quản trị dữ liệu chủ (MDG), đối chiếu chéo đa hệ thống & điều hành SLA/AMS',
      en: 'Master data governance (MDG), cross-system reconciliation, and SLA/AMS governance',
    },
  ],
  stats: [
    {
      value: '8+',
      label: {
        vi: 'Năm quản lý vận hành & triển khai',
        en: 'Years in ops & implementation',
      },
    },
    {
      value: '10+',
      label: {
        vi: 'Hệ thống ERP / MES / Cloud',
        en: 'ERP / MES / Cloud programs',
      },
    },
    {
      value: 'Hybrid',
      label: {
        vi: 'Tích hợp Cloud ↔ On-Premise',
        en: 'Cloud ↔ On-Premise integration',
      },
    },
    {
      value: 'AI+Ops',
      label: {
        vi: 'Tự động hóa & phân tích dữ liệu',
        en: 'Automation & ops intelligence',
      },
    },
  ],
  expertise: [
    {
      index: '01',
      title: 'ERP & Vận hành Doanh nghiệp',
      command: 'erp-ops',
      items: [
        { vi: 'Chiến lược, rollout & quản trị vận hành ERP đa nhà máy', en: 'Multi-site ERP strategy, rollout & operations governance' },
        { vi: 'SAP S/4HANA & ECC (MM, SD, PP, WM/EWM, PS, FI/CO/FM)', en: 'SAP S/4HANA & ECC (MM, SD, PP, WM/EWM, PS, FI/CO/FM)' },
        { vi: 'Chuỗi cung ứng, mua hàng (Ariba) & nhân sự (SF/HCM)', en: 'Supply chain, procurement (Ariba) & HR (SF/HCM)' },
        { vi: 'Quản trị AMS, SLA, RCA & tối ưu chi phí vận hành', en: 'AMS, SLA, RCA governance & operational optimization' },
      ],
      modules: ['S/4HANA', 'Ariba', 'SuccessFactors', 'AMS/SLA'],
    },
    {
      index: '02',
      title: 'Sản xuất, MES & Shop-Floor',
      command: 'mes-mfg',
      items: [
        { vi: 'Đồng bộ ERP ↔ MES theo thời gian thực (WO, BOM, Routing)', en: 'Real-time ERP ↔ MES sync (WO, BOM, Routing)' },
        { vi: 'Quản lý WIP, tiêu hao NVL, nhập xuất kho & truy xuất lô', en: 'WIP tracking, material consumption, WMS & lot traceability' },
        { vi: 'Kiểm soát tiến độ sản xuất, năng suất & chất lượng (IT/OT)', en: 'Production scheduling, efficiency & quality control (IT/OT)' },
        { vi: 'Chuẩn hóa quy trình nhà máy & quản trị tài sản (EAM)', en: 'Shop-floor standardization & asset management (EAM)' },
      ],
      modules: ['MES', 'WIP/BOM', 'WMS/EWM', 'IT/OT'],
    },
    {
      index: '03',
      title: 'Tích hợp Cloud ↔ On-Premise',
      command: 'integration',
      items: [
        { vi: 'Kiến trúc lai giữa SaaS Cloud và hệ thống On-Premise', en: 'Hybrid architecture bridging Cloud SaaS & On-Premise' },
        { vi: 'SAP PI/PO, CIG, REST API, Webhook & Middleware/ETL', en: 'SAP PI/PO, CIG, REST APIs, Webhooks & Middleware/ETL' },
        { vi: 'Giám sát message, hàng đợi lỗi & đối chiếu dữ liệu chéo', en: 'Message monitoring, queue recovery & reconciliation' },
        { vi: 'Quản trị dữ liệu chủ (MDG) & đồng bộ đa nền tảng', en: 'Master data governance (MDG) & cross-platform sync' },
      ],
      modules: ['Cloud', 'On-Prem', 'PI/PO & CIG', 'API/ETL'],
    },
    {
      index: '04',
      title: 'AI Ứng dụng & Tự động hóa',
      command: 'applied-ai',
      items: [
        { vi: 'AI Agent & workflow tự động hóa báo cáo, cảnh báo vận hành', en: 'AI agents & automated operational reporting/alerts' },
        { vi: 'Hệ tri thức nội bộ (RAG) tra cứu SOP, FSD & xử lý sự cố', en: 'Internal RAG knowledge bases for SOPs, FSDs & triage' },
        { vi: 'Đối chiếu bất thường dữ liệu sản xuất, tồn kho & chi phí', en: 'Anomaly detection across production, stock & cost data' },
        { vi: 'Kết hợp phân tích dữ liệu (SQL/Python) hỗ trợ lãnh đạo', en: 'Data analytics (SQL/Python) for decision support' },
      ],
      modules: ['AI Agents', 'RAG', 'Automation', 'Analytics'],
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
      category: { vi: 'Sản xuất, ERP & Vận hành', en: 'Manufacturing, ERP & Ops' },
      command: 'mfg-ops',
      items: ['ERP Strategy', 'MES Integration', 'WMS / EWM', 'S/4HANA & ECC', 'MM / SD / PP / PS', 'EAM', 'AMS / SLA'],
    },
    {
      category: { vi: 'Tích hợp Đa nền tảng', en: 'Hybrid Integration & Cloud' },
      command: 'integration',
      items: ['Cloud ↔ On-Prem', 'SAP Ariba', 'CIG', 'PI / PO', 'REST API', 'ETL / Sync Pipelines', 'MDG', 'SuccessFactors'],
    },
    {
      category: { vi: 'AI Ứng dụng & Dữ liệu', en: 'Applied AI & Data' },
      command: 'ai-data',
      items: ['AI Workflows & Agents', 'RAG / Knowledge Ops', 'SQL & Python', 'Data Reconciliation', 'Root Cause Analysis', 'Automation'],
    },
  ],
  projects: [
    {
      id: 'mfg-multi-system-ops',
      name: 'enterprise-erp-mes-integration',
      client: 'Manufacturing Operations',
      year: '2025 — Present',
      status: 'active',
      summary: {
        vi: 'Điều hành và tích hợp đa hệ thống sản xuất – vận hành (ERP, MES, WMS, nhân sự, mua hàng & báo cáo BI) theo mô hình lai Cloud ↔ On-Premise, kết hợp tự động hóa kiểm soát tồn kho, WIP và cảnh báo AI.',
        en: 'Leading multi-system manufacturing & operations integration (ERP, MES, WMS, HR, procurement & BI) across hybrid Cloud ↔ On-Premise platforms with automated WIP/inventory checks and AI alerts.',
      },
      tech: ['ERP', 'MES', 'Cloud ↔ On-Prem', 'API/Sync', 'AI Automation'],
    },
    {
      id: 'nsrp-ariba-ams',
      name: 'nsrp-cloud-erp-integration',
      client: 'Nghi Son Refinery & Petrochemical',
      year: '2024 — Present',
      status: 'active',
      summary: {
        vi: 'Quản trị vận hành và tích hợp hai chiều giữa nền tảng Cloud (SAP Ariba: SLP, Sourcing, Contract) và hệ thống On-Premise (ECC qua PI/PO/CIG) cho tổ hợp lọc hóa dầu quy mô lớn.',
        en: 'Operating and governing bidirectional integration between Cloud (SAP Ariba: SLP, Sourcing, Contract) and On-Premise (ECC via PI/PO/CIG) for a large-scale refinery complex.',
      },
      tech: ['Cloud ↔ On-Prem', 'SAP Ariba', 'CIG', 'PI/PO', 'FI/CO/MM/SD'],
    },
    {
      id: 'honda-vietnam-ams',
      name: 'honda-vn-manufacturing-ams',
      client: 'Honda Vietnam (via FPT Software)',
      year: '2022 — Present',
      status: 'active',
      summary: {
        vi: 'Triển khai mở rộng (rollout), phân tích FSD và xử lý sự cố gốc rễ cho các luồng sản xuất, vật tư, bán hàng & kho vận (MM/SD/WM/EWM) trong môi trường sản xuất ô tô – xe máy.',
        en: 'Rollout delivery, FSD authoring, and root-cause troubleshooting across manufacturing logistics and warehousing (MM/SD/WM/EWM) in high-volume automotive production.',
      },
      tech: ['Manufacturing', 'MM/SD', 'WM/EWM', 'AMS', 'FSD'],
    },
    {
      id: 'viettel-sap-transform',
      name: 'viettel-enterprise-transformation',
      client: 'Viettel Group (via KPMG)',
      year: '2020 — 2021',
      status: 'archived',
      summary: {
        vi: 'Tham gia chương trình chuyển đổi số & ERP quy mô tập đoàn: xây dựng blueprint, cấu hình giải pháp S/4HANA PS & Ariba, kiểm thử UAT và hỗ trợ vận hành sau Go-live.',
        en: 'Contributed to the group-wide digital & ERP transformation: blueprinting, S/4HANA PS & Ariba configuration, UAT training, and post go-live stabilization.',
      },
      tech: ['Transformation', 'S/4HANA PS', 'Ariba', 'UAT', 'Go-live'],
    },
  ],
  experience: [
    {
      period: '2025 — Present',
      role: {
        vi: 'Quản lý ERP & Hệ thống Vận hành Sản xuất (ERP / MES Manager)',
        en: 'ERP & Manufacturing Systems Manager',
      },
      organization: 'Manufacturing Enterprise',
      location: { vi: 'Hà Nội', en: 'Hanoi' },
      description: {
        vi: 'Lãnh đạo chiến lược & vận hành đa hệ thống (ERP, MES, WMS, HR, BI) kết nối từ Cloud đến On-Premise; thúc đẩy chuẩn hóa dữ liệu liên phòng ban và ứng dụng AI/tự động hóa vào giám sát sản xuất, đối chiếu chi phí và hỗ trợ ra quyết định.',
        en: 'Leading multi-system strategy & operations (ERP, MES, WMS, HR, BI) spanning Cloud and On-Premise; driving cross-functional data standardization and applying AI/automation to shop-floor monitoring, cost reconciliation, and decision support.',
      },
      tags: ['ERP', 'MES', 'Hybrid Integration', 'Applied AI', 'Leadership'],
    },
    {
      period: '2024 — Present',
      role: {
        vi: 'Chuyên gia Tích hợp & Vận hành Cloud ↔ On-Premise (SAP Ariba / MM / PS)',
        en: 'Cloud ↔ On-Premise Integration & SAP Ariba Consultant',
      },
      organization: 'Nghi Son Refinery & Petrochemical (NSRP)',
      location: { vi: 'Việt Nam', en: 'Vietnam' },
      description: {
        vi: 'Vận hành tích hợp hai chiều Ariba (Cloud) ↔ ECC (On-Premise) qua PI/PO/CIG, quản lý SLP, rủi ro NCC, tìm nguồn & hợp đồng; điều tra nguyên nhân gốc rễ (RCA) và triển khai mini-project trọn vòng đời liên phân hệ FI/CO/FM/MM/SD.',
        en: 'Operating bidirectional Ariba (Cloud) ↔ ECC (On-Premise) integration via PI/PO/CIG, SLP, supplier risk, sourcing & contracts; leading RCA and end-to-end mini-projects across FI/CO/FM/MM/SD.',
      },
      tags: ['Cloud ↔ On-Prem', 'Ariba', 'CIG', 'PI/PO', 'Energy'],
    },
    {
      period: '2022 — Present',
      role: {
        vi: 'Chuyên viên Tư vấn Vận hành Sản xuất & Logistics (SAP MM / SD / EWM)',
        en: 'Manufacturing Logistics & SAP MM / SD / EWM Consultant',
      },
      organization: 'FPT Software',
      location: { vi: 'Hà Nội', en: 'Hanoi' },
      description: {
        vi: 'Vận hành AMS & rollout cho Honda Vietnam (sản xuất, vật tư, kho vận MM/SD/WM/EWM); tham gia dự án SK Group HCM (Quản lý thời gian & Tính lương).',
        en: 'AMS and rollout delivery for Honda Vietnam (manufacturing logistics & warehousing MM/SD/WM/EWM); supported SK Group HCM (Time & Payroll).',
      },
      tags: ['Manufacturing', 'MM/SD', 'WM/EWM', 'HCM'],
    },
    {
      period: '2022',
      role: {
        vi: 'Chuyên viên Tư vấn SAP MM / SD / PP',
        en: 'SAP MM / SD / PP Consultant',
      },
      organization: 'Redsun ITI',
      location: { vi: 'Hà Nội', en: 'Hanoi' },
      description: {
        vi: 'Vận hành AMS và triển khai mở rộng chuỗi cung ứng, kho vận & sản xuất chế biến cho tập đoàn F&B.',
        en: 'AMS support and rollout for supply chain, inventory, and production processes across a leading F&B group.',
      },
      tags: ['MM/SD/PP', 'Retail/F&B', 'AMS'],
    },
    {
      period: '2021 — 2022',
      role: {
        vi: 'Chuyên viên Tư vấn Cloud HR (SAP SuccessFactors)',
        en: 'Cloud HR Consultant (SAP SuccessFactors)',
      },
      organization: 'HR Path Vietnam',
      location: { vi: 'Hà Nội', en: 'Hanoi' },
      description: {
        vi: 'Triển khai trọn vòng đời nền tảng Cloud Tuyển dụng (RCM) và Onboarding 2.0 cho Techcombank.',
        en: 'Full-cycle implementation of Cloud Recruiting (RCM) and Onboarding 2.0 for Techcombank.',
      },
      tags: ['Cloud SaaS', 'SuccessFactors', 'RCM', 'ONB 2.0'],
    },
    {
      period: '2020 — 2021',
      role: {
        vi: 'Chuyên viên Tư vấn Chuyển đổi ERP (SAP PS / Ariba)',
        en: 'ERP Transformation Consultant (SAP PS / Ariba)',
      },
      organization: 'KPMG Vietnam',
      location: { vi: 'Hà Nội', en: 'Hanoi' },
      description: {
        vi: 'Tư vấn và triển khai Hệ thống Dự án S/4HANA & Ariba trong Chương trình Chuyển đổi SAP của Tập đoàn Viettel.',
        en: 'Consulting and delivery of S/4HANA Project System & Ariba for the Viettel Group SAP Transformation Program.',
      },
      tags: ['Transformation', 'S/4HANA PS', 'Ariba'],
    },
    {
      period: '2016 — 2020',
      role: {
        vi: 'Chuyên viên Tư vấn ERP / EAM (SAP PS / MM)',
        en: 'ERP / EAM Consultant (SAP PS / MM)',
      },
      organization: 'FPT Information System',
      location: { vi: 'Hà Nội / Bangladesh', en: 'Hanoi / Bangladesh' },
      description: {
        vi: 'Triển khai quốc tế hệ thống ERP/EAM quản trị tài sản & dự án năng lượng cho GTCL (Truyền tải Khí) và EGCB (Phát điện Bangladesh).',
        en: 'International ERP/EAM implementations for Gas Transmission Company Limited (GTCL) & Electricity Generation Company of Bangladesh (EGCB).',
      },
      tags: ['ERP/EAM', 'SAP PS', 'MM', 'Energy'],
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
        vi: 'Đào tạo chuyên sâu về quản trị tổ chức, điều hành và ra quyết định chiến lược.',
        en: 'Focused on governance, organizational management, and strategic decision-making.',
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
