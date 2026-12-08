import type { Metadata } from "next";
import { TrangChu } from "@/src/views/trangChu";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return <TrangChu />;
}
