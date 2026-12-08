import type { Metadata } from "next";
import { TinTuc } from "@/src/views/tinTuc";

export const metadata: Metadata = {
  title: "Tin tức",
  description:
    "Tin tức, thông báo từ Ban Tổ Chức, báo chí và câu chuyện văn hóa Miss Legacy.",
};

export default function TinTucPage() {
  return <TinTuc />;
}
