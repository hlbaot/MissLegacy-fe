export type ContentProvenance = "verified" | "planned" | "placeholder";

export interface AnnouncementConfig {
  enabled: boolean;
  prefix?: string;
  message: string;
  ctaLabel?: string;
  ctaHref?: string;
  provenance: ContentProvenance;
}

export interface NavItem {
  id: string;
  label: string;
  href: string | null;
  isAvailable: boolean;
  children?: NavItem[];
}

export interface HeaderAction {
  id: string;
  label: string;
  href: string | null;
  enabled: boolean;
  isAvailable: boolean;
  statusNote?: string;
}

export interface BrandLogoConfig {
  src: string;
  alt: string;
  width: number;
  height: number;
  tagline: string;
}

export interface HeaderConfig {
  logo: BrandLogoConfig;
  navigation: NavItem[];
  loginAction: HeaderAction;
  primaryCta: HeaderAction;
}

export interface FooterLinkItem {
  id: string;
  label: string;
  href: string | null;
  isAvailable: boolean;
}

export interface FooterInfoItem {
  id: string;
  label: string;
  value: string;
  provenance: ContentProvenance;
}

export interface FooterContactInfo {
  organization: string;
  address: string;
  hotlineDisplay: string;
  hotlineHref: string;
  email: string;
  emailHref: string;
}

export interface FooterConfig {
  brandMessage: string;
  websiteLinksTitle: string;
  websiteLinks: FooterLinkItem[];
  contestInfoTitle: string;
  contestInfoItems: FooterInfoItem[];
  contactTitle: string;
  contact: FooterContactInfo;
  copyrightText: string;
}

export interface LayoutSeedData {
  announcement: AnnouncementConfig;
  header: HeaderConfig;
  footer: FooterConfig;
}
