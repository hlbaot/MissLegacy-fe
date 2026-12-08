import type { Metadata } from "next";
import { DangNhap } from "@/src/views/auth/dangNhap";

export const metadata: Metadata = {
  title: "Đăng nhập",
  description: "Đăng nhập tài khoản Miss Legacy.",
};

export default function DangNhapPage() {
  return <DangNhap />;
}
