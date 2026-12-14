import type { Metadata } from "next";
import "./globals.css";
import GalleryShell from "../components/gallery-shell";

export const metadata: Metadata = {
  title: "모션 노트 — 인터랙션 갤러리",
  description: "기획자와 디자이너가 함께 탐색하는 작고 유용한 인터랙션 라이브러리",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ko"><body><GalleryShell>{children}</GalleryShell></body></html>;
}
