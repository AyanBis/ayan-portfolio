import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ayan Biswas | AI Researcher · Machine Learning Engineer · Founder",
  description:
    "AI Researcher, Machine Learning Engineer, and Founder building autonomous AI systems for cybersecurity (Infiltrix) and preventive healthcare (Preventra). Published researcher at the 69th DAE Symposium on Nuclear Physics. Research Intern at IIT Guwahati.",
  keywords: [
    "AI Researcher",
    "Machine Learning Engineer",
    "Founder",
    "Infiltrix",
    "Preventra",
    "Cybersecurity AI",
    "Healthcare AI",
    "Nuclear Physics",
    "DAE Symposium",
    "IIT Guwahati",
    "Ayan Biswas",
  ],
  openGraph: {
    title: "Ayan Biswas | AI Researcher · Machine Learning Engineer · Founder",
    description:
      "Building autonomous AI systems for cybersecurity and healthcare. Published researcher. Founder of Infiltrix and Preventra.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
