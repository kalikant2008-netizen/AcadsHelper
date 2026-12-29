import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PinnedCoursesProvider } from "@/components/pinned-courses-provider";
import { SubmitModalProvider } from "@/components/submit-modal-provider";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "AcadsHelper — Past papers, playlists, and notes",
  description:
    "Professor-wise PYQs, chapter playlists, and senior notes for our campus — organized by course.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${inter.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-canvas font-sans text-ink antialiased">
        <ThemeProvider>
          <PinnedCoursesProvider>
            <SubmitModalProvider>
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </SubmitModalProvider>
          </PinnedCoursesProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
