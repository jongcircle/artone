import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ARTONE - 전시/클래식 큐레이션",
  description: "전시와 클래식 공연을 큐레이션하고 추천하는 서비스",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
