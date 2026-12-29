import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Personal Trainer Cost Singapore | Rates & Packages | PersonalTrainer.sg",
  description: "Compare personal training rates in Singapore, trial fees for one or two people and package options. Check what is included and when fees can be waived.",
  keywords: [
    "personal trainer cost singapore",
    "personal training rates singapore",
    "personal trainer price singapore",
    "personal training packages singapore",
    "trial session personal trainer singapore",
    "cheap personal trainer singapore",
    "private gym trainer singapore",
    "condo personal trainer cost singapore",
    "Md Salaudin Adam DONN"
  ],
  alternates: {
    canonical: "https://www.personaltrainer.sg/personal-trainer-cost-singapore"
  },
  openGraph: {
    title: "Personal Trainer Cost Singapore | PersonalTrainer.sg",
    description: "Understand personal training rates, trial session fees and package options with PersonalTrainer.sg, Trusted in Singapore Since 2002. 24 Years of Coaching Experience.",
    url: "https://www.personaltrainer.sg/personal-trainer-cost-singapore",
    siteName: "PersonalTrainer.sg",
    images: [
      {
        url: "https://www.personaltrainer.sg/personal-trainer-cost-singapore-2026.avif",
        width: 1672,
        height: 941,
        alt: "Personal Trainer Cost in Singapore by PersonalTrainer.sg"
      }
    ],
    locale: "en_SG",
    type: "article"
  },
  twitter: {
    card: "summary_large_image",
    title: "Personal Trainer Cost Singapore | PersonalTrainer.sg",
    description: "Understand personal training rates, trial session fees and package options with PersonalTrainer.sg, Trusted in Singapore Since 2002.",
    images: ["https://www.personaltrainer.sg/personal-trainer-cost-singapore-2026.avif"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  }
};

export default function PersonalTrainerCostLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
