import type { Metadata } from "next";
import { NotFound } from "@/src/views/notFound";

export const metadata: Metadata = {
  title: "404 – Trang bạn tìm kiếm không tồn tại",
  description:
    "Có thể đường dẫn đã được thay đổi hoặc trang này không còn khả dụng. Hãy tiếp tục hành trình cùng Miss Legacy.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFoundPage() {
  return <NotFound />;
}
