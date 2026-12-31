export async function getStream({ link, signal }: any) {
  const res = await fetch(link, { signal });
  const d = await res.json();
  return [{ server: "Local", link: d.mediaUrl, type: d.ext || "mp4" }];
}
