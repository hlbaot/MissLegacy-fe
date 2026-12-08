import type { Metadata } from "next";
import { DangKyDuThi } from "@/src/views/portal/dangKyDuThi";

export const metadata: Metadata = {
  title: "Đăng ký dự thi",
  description: "Biểu mẫu đăng ký dự thi 06 bước của Miss Legacy.",
};

export default function DangKyDuThiPage() {
  return <DangKyDuThi />;
}
