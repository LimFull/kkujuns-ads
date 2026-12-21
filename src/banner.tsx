import { createRoot } from "react-dom/client";
import { loadAd } from "./ads";

const ad = await loadAd("banners");
if (ad) {
  createRoot(document.getElementById("root")!).render(
    <a className="banner" href={ad.link}>
      <img src={ad.src} alt={`광고: ${ad.alt}`} />
    </a>,
  );
}
