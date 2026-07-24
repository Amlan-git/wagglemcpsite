import WaggleHero from "@/components/waggle/hero";
import WaggleBeforeAfter from "@/components/waggle/before-after";
import WaggleBenefits from "@/components/waggle/benefits";
import WaggleAbout from "@/components/waggle/about";
import WaggleHowItWorks from "@/components/waggle/how-it-works";
import WaggleProductDemo from "@/components/waggle/product-demo";

export default function WebsiteHomepage() {
  return (
    <div className="-mx-4 sm:-mx-6 lg:-mx-8">
      <WaggleHero />
      <WaggleAbout />
      <WaggleBeforeAfter />
      <WaggleBenefits />
      <WaggleHowItWorks />
      <WaggleProductDemo />
    </div>
  );
}
