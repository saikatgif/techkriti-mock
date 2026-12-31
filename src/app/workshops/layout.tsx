import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Workshops",
  description:
    "Hands-on technical workshops at TECHKRITI '26 across AI/ML, Robotics, Web3, Aerospace, and Cybersecurity.",
};

export default function WorkshopsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
