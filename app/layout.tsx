import type { Metadata } from "next";
import { Lato } from "next/font/google";
import "./globals.css";

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "EgoT2 — Egocentric Video Task Translation",
  description:
    "MLDL Course Presentation — EgoT2 (CVPR 2023). Task-general translator for egocentric video understanding. Presented by Ali Vaezi et al.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${lato.variable} scroll-smooth`} suppressHydrationWarning>
      <head>
        {/* Prevent flash of unstyled dark/light mode on load */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('egot2-theme');var d=window.matchMedia('(prefers-color-scheme:dark)').matches;if(s==='dark'||(s===null&&d)){document.documentElement.classList.add('dark')}}catch(e){}})()`,
          }}
        />
      </head>
      <body className="font-sans antialiased bg-white dark:bg-slate-900">{children}</body>
    </html>
  );
}
