import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project enquiry with Mthembo Engineers & Projects. Offices in Harare, Zimbabwe and Johannesburg, South Africa.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
