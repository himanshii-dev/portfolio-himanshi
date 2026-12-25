import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Himanshi Mehra — Full-Stack Developer",
  description:
    "Interactive portfolio of Himanshi Mehra — Full-Stack Developer and B.Tech IT undergraduate at NIT Jalandhar building real-time web systems, role-based platforms, and applied computer vision apps.",
  keywords: [
    "Himanshi Mehra",
    "Full-Stack Developer",
    "NIT Jalandhar",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "Socket.IO",
    "MongoDB",
    "Three.js",
    "Software Engineer Portfolio",
  ],
  openGraph: {
    title: "Himanshi Mehra — Full-Stack Developer",
    description:
      "Selected engineering work including SwiftFix, Talk-a-tive, ProBlog, and AI Cheating Surveillance.",
    type: "website",
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('himanshi-portfolio-theme');
    var valid = ['porcelain', 'midnight', 'sage', 'lavender', 'ocean'];
    var theme = valid.indexOf(saved) !== -1 ? saved : 'porcelain';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'porcelain');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="porcelain" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600&family=IBM+Plex+Mono:wght@400;500;600&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
