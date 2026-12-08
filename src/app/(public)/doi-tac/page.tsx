import type { Metadata } from "next";
import { DoiTac } from "@/src/views/doiTac";

export const metadata: Metadata = {
  title: "Đối tác & Nhà tài trợ",
  description:
    "Thông tin các đơn vị đồng hành, đối tác và nhà tài trợ của Miss Legacy.",
};

export default function DoiTacPage() {
  return <DoiTac />;
}
