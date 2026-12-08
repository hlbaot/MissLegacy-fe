import type { Metadata } from "next";
import { KhoiPhucMatKhau } from "@/src/views/auth/khoiPhucMatKhau";

export const metadata: Metadata = {
  title: "Khôi phục mật khẩu",
  description: "Thiết lập mật khẩu mới cho tài khoản Miss Legacy.",
};

export default function KhoiPhucMatKhauPage() {
  return <KhoiPhucMatKhau />;
}
