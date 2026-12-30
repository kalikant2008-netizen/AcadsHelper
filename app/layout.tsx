import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { MotionProvider } from "@/components/motion-provider";
import { PinnedCoursesProvider } from "@/components/pinned-courses-provider";
import { SubmitModalProvider } from "@/components/submit-modal-provider";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-newsreader",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plus-jakarta-sans",
});

export const metadata: Metadata = {
  title: "AcadsHelper — Calm campus archive for IIITDM Jabalpur",
  description:
    "Professor-wise PYQs, chapter playlists, and senior notes for IIITDM Jabalpur — organized gently by course and branch.",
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
      className={`${newsreader.variable} ${plusJakartaSans.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-canvas font-sans text-ink antialiased">
        <ThemeProvider>
          <MotionProvider>
            <PinnedCoursesProvider>
              <SubmitModalProvider>
                <Navbar />
                <main className="flex-1">{children}</main>
                <Footer />
              </SubmitModalProvider>
            </PinnedCoursesProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
