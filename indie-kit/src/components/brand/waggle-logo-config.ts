export type WaggleLogoVariant = "wordmark" | "icon";

const WAGGLE_LOGO_ASSETS = {
  wordmark: {
    alt: "Waggle",
    height: 223,
    src: "/assets/waggle-wordmark.png",
    width: 543,
  },
  icon: {
    alt: "Waggle",
    height: 512,
    src: "/assets/waggle-icon.png",
    width: 512,
  },
} as const;

export function getWaggleLogoAsset(variant: WaggleLogoVariant) {
  return WAGGLE_LOGO_ASSETS[variant];
}

export function getWaggleFaviconUrls() {
  return {
    ico: "/favicon.ico?v=20260722-3",
    png: `${WAGGLE_LOGO_ASSETS.icon.src}?v=20260722-3`,
  } as const;
}
