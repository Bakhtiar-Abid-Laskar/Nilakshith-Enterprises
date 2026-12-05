import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '3D Lab — Nilakshith Enterprise',
  description: 'Internal R3F 3D scene lab and performance verification.',
  robots: { index: false, follow: false },
};

export default function ThreeDLabLayout({ children }: { children: React.ReactNode }) {
  return children;
}
