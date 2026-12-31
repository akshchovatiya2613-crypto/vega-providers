export async function getMeta({ link, signal }: any) {
  const res = await fetch(link, { signal });
  const d = await res.json();
  return {
    title: d.title,
    synopsis: d.summary || "",
    image: d.poster,
    type: d.isSeries ? "series" : "movie",
    linkList: [{ title: "Watch", episodesLink: "", quality: "1080", directLinks: d.sources }],
  };
}
