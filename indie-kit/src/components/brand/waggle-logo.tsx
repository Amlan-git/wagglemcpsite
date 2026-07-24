import Image from "next/image";

import {
  getWaggleLogoAsset,
  type WaggleLogoVariant,
} from "./waggle-logo-config";

type WaggleLogoProps = {
  className?: string;
  decorative?: boolean;
  priority?: boolean;
  variant?: WaggleLogoVariant;
};

export function WaggleLogo({
  className,
  decorative = false,
  priority = false,
  variant = "wordmark",
}: WaggleLogoProps) {
  const asset = getWaggleLogoAsset(variant);

  return (
    <Image
      src={asset.src}
      alt={decorative ? "" : asset.alt}
      aria-hidden={decorative || undefined}
      width={asset.width}
      height={asset.height}
      className={className}
      priority={priority}
    />
  );
}

export default WaggleLogo;
