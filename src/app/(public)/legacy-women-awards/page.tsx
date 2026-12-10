import type { Metadata } from "next";
import { LegacyWomenAwards } from "@/src/views/legacyWomenAwards";

export const metadata: Metadata = {
  title: "Legacy Women Awards",
  description:
    "Vinh danh Phụ nữ Kiến tạo Di sản – Legacy Women Awards trong hệ sinh thái Đại sứ Tinh hoa Sắc Việt – Miss Legacy.",
};

export default function LegacyWomenAwardsPage() {
  return <LegacyWomenAwards />;
}
