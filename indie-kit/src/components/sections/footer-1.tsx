import Link from "next/link";
import { WaggleLogo } from "@/components/brand/waggle-logo";

const FooterSection = () => {
  return (
    <section className="mx-auto flex w-full flex-col items-center p-4">
      <div className="w-full rounded-full border bg-background/95 px-6 py-4 shadow-lg backdrop-blur-xs supports-backdrop-filter:bg-background/60">
        <div className="flex flex-col items-center justify-between gap-4 text-sm sm:flex-row">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <Link
                href="/"
                aria-label="Waggle home"
                className="flex items-center"
              >
                <WaggleLogo decorative className="h-7 w-auto" />
              </Link>
              <span className="text-muted-foreground">
                © {new Date().getFullYear()}
              </span>
            </div>
          </div>

          <nav className="flex items-center gap-6 text-muted-foreground">
            <Link href="/about" className="hover:text-primary">
              About
            </Link>
            <Link href="/terms" className="hover:text-primary">
              Terms
            </Link>
            <Link href="/privacy" className="hover:text-primary">
              Privacy
            </Link>
            <Link href="/contact" className="hover:text-primary">
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </section>
  );
};

export default FooterSection;
