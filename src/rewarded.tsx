import { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { loadAd } from "./ads";

type Status = "ready" | "playing" | "ended" | "failed" | "closed";

/** 이 페이지를 띄운 앱(React Native 웹뷰)에 결과를 알린다 */
function notifyHost(result: "completed" | "failed") {
  (window as { ReactNativeWebView?: { postMessage(message: string): void } })
    .ReactNativeWebView?.postMessage(JSON.stringify({ type: "kkujuns-ads", result }));
}

function Rewarded({ src, link }: { src: string; link: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<Status>("ready");
  const [remaining, setRemaining] = useState<number | null>(null);
  const [muted, setMuted] = useState(true); // 브라우저는 소리 있는 자동 재생을 막는다

  if (status === "closed") return <p className="done">광고가 끝났어요</p>;

  const close = (result: "completed" | "failed") => {
    notifyHost(result);
    setStatus("closed");
  };

  return (
    <main className="rewarded">
      <video
        ref={videoRef}
        src={src}
        autoPlay
        playsInline
        muted={muted}
        onPlaying={() => setStatus("playing")}
        onTimeUpdate={(e) => setRemaining(Math.ceil(e.currentTarget.duration - e.currentTarget.currentTime))}
        onEnded={() => setStatus("ended")}
        onError={() => setStatus("failed")}
        onClick={() => window.open(link, "_blank")}
      />
      <header>
        <span className="badge">광고</span>
        {status === "ended" && <button onClick={() => close("completed")}>보상 받고 닫기</button>}
        {status === "failed" && <button onClick={() => close("failed")}>닫기</button>}
        {status === "playing" && remaining !== null && <span>{remaining}초 뒤 보상을 받을 수 있어요</span>}
      </header>
      <footer>
        <a href={link} target="_blank" rel="noreferrer">내기한판 열기</a>
        {status !== "ended" && <button onClick={() => setMuted(!muted)}>{muted ? "소리 켜기" : "소리 끄기"}</button>}
      </footer>
    </main>
  );
}

const ad = await loadAd("videos");
if (ad) createRoot(document.getElementById("root")!).render(<Rewarded {...ad} />);
