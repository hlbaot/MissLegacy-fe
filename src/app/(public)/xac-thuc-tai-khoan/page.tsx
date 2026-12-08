import type { Metadata } from "next";
import { XacThucTaiKhoan } from "@/src/views/auth/xacThucTaiKhoan";

export const metadata: Metadata = {
  title: "Xác thực tài khoản",
  description: "Xác thực tài khoản Miss Legacy.",
};

export default function XacThucTaiKhoanPage() {
  return <XacThucTaiKhoan />;
}
