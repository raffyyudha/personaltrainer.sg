import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Body Transformation Singapore | Client Results & Stories",
  description: "See body transformation photos and client stories from Singapore. Explore weight loss and strength training options and ask about a trial session.",
  alternates: {
    canonical: "https://www.personaltrainer.sg/results"
  }
};

export default function ResultsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}


