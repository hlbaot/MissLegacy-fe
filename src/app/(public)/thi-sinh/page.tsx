import type { Metadata } from "next";
import { ThiSinh } from "@/src/views/thiSinh";

export const metadata: Metadata = {
  title: "Thí sinh",
  description:
    "Danh sách, tìm kiếm theo tên hoặc SBD và hồ sơ thí sinh Miss Legacy.",
};

export default function ThiSinhPage() {
  return <ThiSinh />;
}
