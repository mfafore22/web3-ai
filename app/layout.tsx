import './ui/global.css';
import { inter } from './ui/font';
import { Metadata } from 'next';

// Metadata for SEO and PWA
export const metadata: Metadata = {
  title: {
    template: '%s | Web3 AI Dashboard',
    default: 'Web3 AI Dashboard',
  },
  description: 'A modern Web3 and AI dashboard starter built with Next.js App Router.',
  metadataBase: new URL('https://your-app-domain.com'), // ← Update to your real domain!
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-[#0f111a] text-[#f1f3f7] antialiased min-h-screen`}>
        {/* -- Optional: App Header/Navbar -- */}
        {/* <header className="w-full border-b border-[#22263b] bg-[#161822] py-4 px-8 flex items-center justify-between">
          <div className="font-bold text-xl tracking-wide">Web3AI</div>
          <button className="wallet-btn">Connect Wallet</button>
        </header> */}
        
        {/* Main dashboard/app content */}
        <main className="flex flex-col min-h-screen w-full">{children}</main>
        
        {/* -- Optional: Footer, Toasts, or Modals can go here -- */}
      </body>
    </html>
  );
}
