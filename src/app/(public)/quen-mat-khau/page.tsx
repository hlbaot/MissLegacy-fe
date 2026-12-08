import type { Metadata } from "next";
import { QuenMatKhau } from "@/src/views/auth/quenMatKhau";

export const metadata: Metadata = {
  title: "Quên mật khẩu",
  description: "Yêu cầu khôi phục mật khẩu tài khoản Miss Legacy.",
};

export default function QuenMatKhauPage() {
  return <QuenMatKhau />;
}
