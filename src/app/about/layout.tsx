import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meet DONN | Personal Trainer in Singapore Since 2002",
  description: "Meet Md Salaudin Adam (DONN), founder of PersonalTrainer.sg. Learn how he plans personal training sessions around your goals, schedule and location.",
  alternates: {
    canonical: "https://www.personaltrainer.sg/about"
  }
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}


