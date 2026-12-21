export interface Ad {
  src: string;
  alt?: string;
  /** 마지막 노출일 (KST, YYYY-MM-DD). 없으면 상시 */
  until?: string;
}

/** 노출 기한이 남은 광고 중 하나를 무작위로 고른다. 없으면 null */
export function pickAd(ads: Ad[], today: string, random = Math.random): Ad | null {
  const live = ads.filter((ad) => !ad.until || today <= ad.until);
  return live[Math.floor(random() * live.length)] ?? null;
}

/** 접속할 때마다 새로 고른 광고 1개와 연결 주소 */
export async function loadAd(kind: "banners" | "videos") {
  const base = import.meta.env.BASE_URL;
  const manifest = await fetch(`${base}ads.json`).then((res) => res.json());
  const todayKst = new Date(Date.now() + 9 * 3_600_000).toISOString().slice(0, 10);
  const ad = pickAd(manifest[kind], todayKst);
  return ad && { src: base + ad.src, alt: ad.alt ?? "", link: manifest.link as string };
}
