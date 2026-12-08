import type { Metadata } from "next";
import { DangKy } from "@/src/views/auth/dangKy";

export const metadata: Metadata = {
  title: "Đăng ký tài khoản",
  description: "Đăng ký tài khoản Miss Legacy.",
};

export default function DangKyPage() {
  return <DangKy />;
}
