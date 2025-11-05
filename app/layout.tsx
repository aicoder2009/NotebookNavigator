import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NotebookNavigator - Find Your Perfect Laptop",
  description: "An intelligent laptop finder powered by Claude AI. Answer a few questions and get personalized laptop recommendations tailored to your needs.",
  keywords: ["laptop", "notebook", "laptop finder", "laptop recommendations", "AI", "Claude"],
  authors: [{ name: "NotebookNavigator" }],
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
