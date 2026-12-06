import type { Metadata } from "next";
import { DivisionPage } from "@/components/division-page";

export const metadata: Metadata = {
  title: "SaaS Subscriptions",
  description:
    "Ready-to-use business software on subscription: HRMS solutions, business management systems and cloud applications.",
};

export default function SaasSubscriptionsPage() {
  return <DivisionPage slug="saas-subscriptions" showProducts />;
}
