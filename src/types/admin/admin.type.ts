export type AdminRole =
  | "Super Admin"
  | "Lead/BTC"
  | "Team thí sinh"
  | "Team truyền thông"
  | "Team bình chọn";

export type AdminModuleSlug =
  | "dashboard"
  | "noi-dung"
  | "ho-so"
  | "thi-sinh"
  | "binh-chon"
  | "banner"
  | "thu-vien"
  | "nha-tai-tro"
  | "thong-bao"
  | "tai-khoan"
  | "bao-cao"
  | "nhat-ky";

export interface AdminNavItem {
  slug: AdminModuleSlug;
  label: string;
  href: string;
  allowedRoles: AdminRole[];
}

export interface AdminStatCard {
  id: string;
  label: string;
  value: string;
  previewBadge: string;
  note: string;
}

export interface AdminTableRow {
  id: string;
  code: string;
  title: string;
  categoryOrRole: string;
  status: string;
  statusTone: "neutral" | "active" | "warning" | "success";
  updatedAt: string;
  note: string;
}

export interface HomepageSectionToggle {
  id: string;
  name: string;
  visible: boolean;
  note: string;
}

export interface BannerConfigRow {
  id: string;
  title: string;
  device: "Desktop & Mobile" | "Desktop" | "Mobile";
  schedule: string;
  ctaLabel: string;
  active: boolean;
}

export interface AdminModuleConfig {
  slug: AdminModuleSlug;
  title: string;
  description: string;
  supportsReviewActions?: boolean;
  readOnlyResultsNotice?: string;
  filterOptions: string[];
  rows: AdminTableRow[];
}

export interface AdminSeedData {
  roles: AdminRole[];
  navigation: AdminNavItem[];
  dashboardStats: AdminStatCard[];
  homepageSections: HomepageSectionToggle[];
  banners: BannerConfigRow[];
  modules: Record<Exclude<AdminModuleSlug, "dashboard">, AdminModuleConfig>;
}
