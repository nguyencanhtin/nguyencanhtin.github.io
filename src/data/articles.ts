import type { ArticleMeta } from '../types';

import aribaVi from '../content/articles/tich-hop-ariba-ecc-cig.vi.md?raw';
import aribaEn from '../content/articles/tich-hop-ariba-ecc-cig.en.md?raw';
import amsVi from '../content/articles/quan-tri-ams-sap-san-xuat.vi.md?raw';
import amsEn from '../content/articles/quan-tri-ams-sap-san-xuat.en.md?raw';
import dataVi from '../content/articles/chuan-hoa-du-lieu-di-tru-erp.vi.md?raw';
import dataEn from '../content/articles/chuan-hoa-du-lieu-di-tru-erp.en.md?raw';

/**
 * Danh sách bài viết nghiên cứu & ghi chép chuyên môn.
 * Để thêm bài mới: tạo cặp file .vi.md / .en.md trong `src/content/articles/`
 * và khai báo thêm một mục tại đây.
 */
export const articles: ArticleMeta[] = [
  {
    slug: 'tich-hop-ariba-ecc-cig',
    title: {
      vi: 'Kiến trúc tích hợp SAP Ariba ↔ ECC / S/4HANA qua CIG & PI/PO',
      en: 'Integration Architecture: SAP Ariba ↔ ECC / S/4HANA via CIG & PI/PO',
    },
    subtitle: {
      vi: 'Ghi chép thực tế về đồng bộ nhà cung cấp (SLP), luồng PR/PO, hợp đồng và cách giám sát lỗi message hai chiều.',
      en: 'Practical notes on SLP vendor sync, PR/PO and contract flows, and bidirectional message error monitoring.',
    },
    date: '2026-11-18',
    category: { vi: 'SAP Ariba & Tích hợp', en: 'SAP Ariba & Integration' },
    tags: ['Ariba', 'CIG', 'PI/PO', 'SLP'],
    readTimeMin: 6,
    featured: true,
    citation:
      'Nguyen, Canh Tin (2026). "Kiến trúc tích hợp SAP Ariba ↔ ECC / S/4HANA qua CIG & PI/PO."',
    fileVi: aribaVi,
    fileEn: aribaEn,
  },
  {
    slug: 'quan-tri-ams-sap-san-xuat',
    title: {
      vi: 'Kinh nghiệm vận hành AMS cho hệ thống SAP MM/SD/WM trong sản xuất',
      en: 'Operating SAP MM/SD/WM AMS in Manufacturing & Energy Environments',
    },
    subtitle: {
      vi: 'Từ phân loại sự cố, điều tra nguyên nhân gốc rễ (RCA) đến viết FSD và kiểm soát hồi quy khi rollout.',
      en: 'From incident triage and root-cause analysis (RCA) to FSD authoring and rollout regression control.',
    },
    date: '2026-09-25',
    category: { vi: 'SAP Logistics & AMS', en: 'SAP Logistics & AMS' },
    tags: ['MM', 'SD', 'WM/EWM', 'AMS'],
    readTimeMin: 5,
    featured: true,
    citation:
      'Nguyen, Canh Tin (2026). "Kinh nghiệm vận hành AMS cho hệ thống SAP MM/SD/WM trong sản xuất."',
    fileVi: amsVi,
    fileEn: amsEn,
  },
  {
    slug: 'chuan-hoa-du-lieu-di-tru-erp',
    title: {
      vi: 'Quy trình chuẩn hóa dữ liệu chủ & đối chiếu chéo khi triển khai ERP',
      en: 'Master Data Standardization & Reconciliation in ERP Implementations',
    },
    subtitle: {
      vi: 'Nguyên tắc làm sạch dữ liệu Vendor, Material và Contract trước khi chuyển đổi (cutover) và vận hành MDG.',
      en: 'Principles for cleansing Vendor, Material, and Contract records before cutover and MDG governance.',
    },
    date: '2026-07-12',
    category: { vi: 'Dữ liệu & Quản trị ERP', en: 'ERP Data & Governance' },
    tags: ['MDG', 'Data Migration', 'Cutover', 'SAP'],
    readTimeMin: 5,
    featured: false,
    citation:
      'Nguyen, Canh Tin (2026). "Quy trình chuẩn hóa dữ liệu chủ & đối chiếu chéo khi triển khai ERP."',
    fileVi: dataVi,
    fileEn: dataEn,
  },
];
