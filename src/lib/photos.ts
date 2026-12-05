/**
 * Stock photos (Unsplash license: free to use, no attribution required).
 * next/image fetches the source once and serves resized AVIF/WebP copies, so the source size
 * here only needs to cover the largest rendered width.
 */
function unsplash(id: string, width: number) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;
}

export const photos = {
  hero: unsplash("1574362848149-11496d93a7c7", 1400),
  apartment: unsplash("1493809842364-78817add7ffb", 1000),
  house: unsplash("1430285561322-7808604715df", 1000),
  building: unsplash("1460317442991-0ec209397118", 1000),
  portfolio: unsplash("1567496898669-ee935f5f647a", 1000),
} as const;
