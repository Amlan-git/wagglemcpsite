const YOUTUBE_EMBED_ALLOW =
  "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

export function getStaticProductDemoEmbed(videoId: string) {
  const url = new URL(`https://www.youtube-nocookie.com/embed/${videoId}`);

  url.searchParams.set("autoplay", "1");
  url.searchParams.set("mute", "1");
  url.searchParams.set("controls", "1");
  url.searchParams.set("playsinline", "1");
  url.searchParams.set("rel", "0");

  return {
    allow: YOUTUBE_EMBED_ALLOW,
    src: url.toString(),
    title: "See how Waggle works",
  };
}
