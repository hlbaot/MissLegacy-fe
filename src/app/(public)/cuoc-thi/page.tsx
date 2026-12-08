import type { Metadata } from "next";
import { CuocThi } from "@/src/views/cuocThi";

export const metadata: Metadata = {
  title: "Cuộc thi",
  description:
    "Thông tin giải thưởng, lộ trình dự kiến và quy chế cuộc thi Đại sứ Tinh hoa Sắc Việt – Miss Legacy.",
};

export default function CuocThiPage() {
  return <CuocThi />;
}
