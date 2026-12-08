import type { Metadata } from "next";
import { LienHe } from "@/src/views/lienHe";

export const metadata: Metadata = {
  title: "Liên hệ",
  description:
    "Thông tin liên hệ chính thức của Ban Tổ Chức Miss Legacy – QTM.",
};

export default function LienHePage() {
  return <LienHe />;
}
