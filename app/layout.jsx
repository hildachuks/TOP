import './globals.css';

export const metadata = {
  title: 'Prism — Funnels that convert',
  description:
    'Prism is a mobile-first interactive funnel builder with built-in automation, conditional logic, A/B testing and analytics. An improved, open take on Perspective.co.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
