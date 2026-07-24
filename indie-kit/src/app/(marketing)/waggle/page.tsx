import type { Metadata } from "next";
import WaggleHero from "@/components/waggle/hero";
import WaggleBeforeAfter from "@/components/waggle/before-after";
import WaggleBenefits from "@/components/waggle/benefits";
import WaggleAbout from "@/components/waggle/about";
import WaggleHowItWorks from "@/components/waggle/how-it-works";
import WaggleProductDemo from "@/components/waggle/product-demo";
import AmbientContinuation from "@/components/waggle/ambient-continuation";

export const metadata: Metadata = {
  title: "Waggle MCP",
  description:
    "Waggle is a local-first MCP memory layer that gives AI coding agents persistent graph memory across sessions, tools, and context windows.",
};

export default function WaggleLandingPage() {
  return (
    <>
      <WaggleHero />
      <AmbientContinuation>
        <WaggleAbout />
        <WaggleBeforeAfter />
        <WaggleBenefits />
        <WaggleHowItWorks />
        <WaggleProductDemo />
      </AmbientContinuation>
    </>
  );
}
