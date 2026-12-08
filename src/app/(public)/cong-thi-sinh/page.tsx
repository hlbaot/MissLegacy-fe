import type { Metadata } from "next";
import { CongThiSinh } from "@/src/views/portal/congThiSinh";

export const metadata: Metadata = {
  title: "Cổng thí sinh",
  description: "Cổng quản lý hồ sơ và theo dõi xét duyệt thí sinh Miss Legacy.",
};

export default function CongThiSinhPage() {
  return <CongThiSinh />;
}
