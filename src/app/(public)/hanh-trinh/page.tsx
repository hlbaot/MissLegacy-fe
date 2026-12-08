import type { Metadata } from "next";
import { HanhTrinh } from "@/src/views/hanhTrinh";

export const metadata: Metadata = {
  title: "Hành trình Miss Legacy",
  description:
    "Lộ trình các giai đoạn dự kiến, 05 tập truyền hình thực tế và thư viện tư liệu Miss Legacy.",
};

export default function HanhTrinhPage() {
  return <HanhTrinh />;
}
