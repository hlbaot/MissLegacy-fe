import type { Metadata } from "next";
import { GioiThieu } from "@/src/views/gioiThieu";

export const metadata: Metadata = {
  title: "Về Miss Legacy",
  description:
    "Bối cảnh, định vị, năm trụ cột chiến lược và hệ sinh thái Đại sứ Tinh hoa Sắc Việt – Miss Legacy.",
};

export default function GioiThieuPage() {
  return <GioiThieu />;
}
