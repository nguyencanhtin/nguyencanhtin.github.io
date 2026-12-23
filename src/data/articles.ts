import type { ArticleMeta } from '../types';

import aiVi from '../content/articles/ai-ung-dung-san-xuat-van-hanh.vi.md?raw';
import aiEn from '../content/articles/ai-ung-dung-san-xuat-van-hanh.en.md?raw';
import hrVi from '../content/articles/quan-ly-nhan-su-thong-minh-cloud-onpremise.vi.md?raw';
import hrEn from '../content/articles/quan-ly-nhan-su-thong-minh-cloud-onpremise.en.md?raw';
import mesVi from '../content/articles/tich-hop-erp-mes-san-xuat.vi.md?raw';
import mesEn from '../content/articles/tich-hop-erp-mes-san-xuat.en.md?raw';
import aribaVi from '../content/articles/tich-hop-ariba-ecc-cig.vi.md?raw';
import aribaEn from '../content/articles/tich-hop-ariba-ecc-cig.en.md?raw';
import dataVi from '../content/articles/chuan-hoa-du-lieu-di-tru-erp.vi.md?raw';
import dataEn from '../content/articles/chuan-hoa-du-lieu-di-tru-erp.en.md?raw';

/**
 * Danh sách bài viết nghiên cứu & ghi chép chuyên môn.
 * Để thêm bài mới: tạo cặp file .vi.md / .en.md trong `src/content/articles/`
 * và khai báo thêm một mục tại đây.
 */
export const articles: ArticleMeta[] = [
  {
    slug: 'quan-ly-nhan-su-thong-minh-cloud-onpremise',
    title: {
      vi: 'Quản lý nhân sự thông minh & tuyển dụng nhanh đa quốc gia (Cloud ↔ On-Premise): Bài học từ Techcombank',
      en: 'Smart Multinational HR & Fast Recruiting (Cloud ↔ On-Premise): Lessons from Techcombank',
    },
    subtitle: {
      vi: 'Kinh nghiệm thực tế triển khai SuccessFactors Recruiting (RCM), chuyển tiếp Onboarding 1.0 → 2.0 và kết nối dữ liệu nhân sự đa nền tảng.',
      en: 'Practical lessons implementing SuccessFactors Recruiting (RCM), transitioning Onboarding 1.0 → 2.0, and integrating hybrid HR landscapes.',
    },
    date: '2026-12-23',
    category: { vi: 'Nhân sự Thông minh & Cloud', en: 'Smart HR & Cloud' },
    tags: ['SuccessFactors', 'Smart HR', 'Recruiting', 'Cloud ↔ On-Prem'],
    readTimeMin: 6,
    featured: true,
    citation:
      'Nguyen, Canh Tin (2026). "Quản lý nhân sự thông minh & tuyển dụng nhanh đa quốc gia (Cloud ↔ On-Premise): Bài học từ Techcombank." nguyencanhtin.github.io.',
    fileVi: hrVi,
    fileEn: hrEn,
  },
  {
    slug: 'ai-ung-dung-san-xuat-van-hanh',
    title: {
      vi: 'Ứng dụng AI & tự động hóa thực dụng trong sản xuất và vận hành đa hệ thống',
      en: 'Applied AI & Pragmatic Automation in Multi-System Manufacturing Operations',
    },
    subtitle: {
      vi: 'Từ AI tra cứu SOP/FSD (RAG), tự động đối chiếu dữ liệu ERP–MES đến cảnh báo bất thường tồn kho, WIP và chi phí sản xuất.',
      en: 'From internal RAG knowledge bases for SOP/FSDs to automated ERP–MES reconciliation and anomaly alerts across WIP, stock, and cost.',
    },
    date: '2026-12-20',
    category: { vi: 'AI & Vận hành', en: 'AI & Operations' },
    tags: ['AI', 'Automation', 'Manufacturing', 'RAG'],
    readTimeMin: 6,
    featured: true,
    citation:
      'Nguyen, Canh Tin (2026). "Ứng dụng AI & tự động hóa thực dụng trong sản xuất và vận hành đa hệ thống." nguyencanhtin.github.io.',
    fileVi: aiVi,
    fileEn: aiEn,
  },
  {
    slug: 'tich-hop-erp-mes-san-xuat',
    title: {
      vi: 'Kiến trúc tích hợp đa hệ thống sản xuất: ERP ↔ MES ↔ WMS theo thời gian thực',
      en: 'Multi-System Manufacturing Architecture: Real-Time ERP ↔ MES ↔ WMS Integration',
    },
    subtitle: {
      vi: 'Thiết kế luồng lệnh sản xuất (WO), BOM/Routing, ghi nhận WIP, tiêu hao nguyên vật liệu và truy xuất nguồn gốc lô (Lot Traceability).',
      en: 'Designing work order (WO), BOM/Routing, WIP tracking, material consumption, and lot traceability flows across plant systems.',
    },
    date: '2026-11-28',
    category: { vi: 'Sản xuất & MES', en: 'Manufacturing & MES' },
    tags: ['MES', 'ERP', 'WMS', 'Integration'],
    readTimeMin: 7,
    featured: true,
    citation:
      'Nguyen, Canh Tin (2026). "Kiến trúc tích hợp đa hệ thống sản xuất: ERP ↔ MES ↔ WMS theo thời gian thực." nguyencanhtin.github.io.',
    fileVi: mesVi,
    fileEn: mesEn,
  },
  {
    slug: 'tich-hop-ariba-ecc-cig',
    title: {
      vi: 'Kiến trúc tích hợp đa nền tảng Cloud ↔ On-Premise: Ariba, CIG & PI/PO',
      en: 'Hybrid Cloud ↔ On-Premise Integration: SAP Ariba, CIG & PI/PO Architecture',
    },
    subtitle: {
      vi: 'Kinh nghiệm vận hành đồng bộ nhà cung cấp (SLP), luồng PR/PO/Contract hai chiều và kiểm soát lỗi message qua 4 lớp.',
      en: 'Lessons learned operating bidirectional SLP, PR/PO, and contract sync with four-layer message monitoring.',
    },
    date: '2026-10-18',
    category: { vi: 'Cloud ↔ On-Prem', en: 'Cloud ↔ On-Prem' },
    tags: ['Cloud', 'On-Premise', 'Ariba', 'CIG'],
    readTimeMin: 6,
    featured: false,
    citation:
      'Nguyen, Canh Tin (2026). "Kiến trúc tích hợp đa nền tảng Cloud ↔ On-Premise: Ariba, CIG & PI/PO." nguyencanhtin.github.io.',
    fileVi: aribaVi,
    fileEn: aribaEn,
  },
  {
    slug: 'chuan-hoa-du-lieu-di-tru-erp',
    title: {
      vi: 'Quản trị dữ liệu chủ & đối chiếu chéo khi triển khai / chuyển đổi hệ thống ERP & MES',
      en: 'Master Data Governance & Reconciliation Across ERP & MES Transformations',
    },
    subtitle: {
      vi: 'Nguyên tắc làm sạch Vendor, Material, BOM và kiểm soát sai lệch số liệu trước kỳ Cutover và sau Go-live.',
      en: 'Principles for cleansing Vendor, Material, and BOM records and reconciling variances before cutover and post go-live.',
    },
    date: '2026-08-12',
    category: { vi: 'Dữ liệu & Quản trị', en: 'Data & Governance' },
    tags: ['MDG', 'Data Migration', 'Cutover', 'Operations'],
    readTimeMin: 5,
    featured: false,
    citation:
      'Nguyen, Canh Tin (2026). "Quản trị dữ liệu chủ & đối chiếu chéo khi triển khai / chuyển đổi hệ thống ERP & MES." nguyencanhtin.github.io.',
    fileVi: dataVi,
    fileEn: dataEn,
  },
];
