import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '사주 분석 | AI Saju',
  description: 'AI를 통한 한국 전통 사주 분석 서비스',
  keywords: ['사주', 'saju', '운세', '점', '분석'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="bg-gray-50">{children}</body>
    </html>
  );
}
