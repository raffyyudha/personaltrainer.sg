import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Personal Training Singapore | Weight Loss, Strength & Seniors",
  description: "Choose a weight loss personal trainer, strength training or senior fitness in Singapore. Explore home and condo gym sessions, rates and trial availability.",
  alternates: {
    canonical: "https://www.personaltrainer.sg/services"
  }
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}


