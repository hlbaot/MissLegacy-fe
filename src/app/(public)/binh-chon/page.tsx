import type { Metadata } from "next";
import { BinhChon } from "@/src/views/voting/binhChon";

export const metadata: Metadata = {
  title: "Bình chọn",
  description: "Cổng bình chọn miễn phí dành cho khán giả Miss Legacy.",
};

export default function BinhChonPage() {
  return <BinhChon />;
}
