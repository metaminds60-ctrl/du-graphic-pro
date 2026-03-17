import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Notebook Manufacturing | DU Graphics Printers',
  description: 'Custom notebook manufacturers in Pakistan. We specialize in corporate diaries, school journals, and premium branded notebooks with bulk production.',
};

export default function NotebookManufacturingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
