import { useEffect, useRef, useState } from "react";
import VideoTile from "./VideoTile.jsx";
import { FaEye, FaEyeSlash } from "react-icons/fa";
export default function FloatingVideoContainer({
  localStream,
  remoteStream,
  isLocalMuted,
  isLocalVideoOff,
  hidden = false
}) {
  const containerRef = useRef(null);
  const dragCleanup = useRef(() => {});
  useEffect(() => () => dragCleanup.current(), []);
  const [isLocalHidden, setIsLocalHidden] = useState(false);
  const [pos, setPos] = useState(() => {
    try {
      const raw = localStorage.getItem("floatingVideoPos");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.x === "number" && typeof parsed.y === "number") {
          if (parsed.x > -1000 && parsed.y > -1000) {
            return {
              x: Math.max(10, Math.min(window.innerWidth - 260, parsed.x)),
              y: Math.max(10, Math.min(window.innerHeight - 350, parsed.y))
            };
          }
        }
      }
    } catch { /* Storage may be unavailable; use the default position below. */ }
    return {
      x: 20,
      y: 80
    };
  });
  const posRef = useRef(pos);
  useEffect(() => {
    posRef.current = pos;
  }, [pos]);
  const handlePointerDown = e => {
    if (e.button !== 0) return;
    e.preventDefault();
    const el = containerRef.current;
    if (!el) return;
    try {
      el.setPointerCapture(e.pointerId);
    } catch { /* Window listeners below also handle movement without pointer capture. */ }
    const offsetX = e.clientX - pos.x;
    const offsetY = e.clientY - pos.y;
    const handlePointerMove = moveEvent => {
      let newX = moveEvent.clientX - offsetX;
      let newY = moveEvent.clientY - offsetY;
      newX = Math.max(10, Math.min(window.innerWidth - 260, newX));
      newY = Math.max(10, Math.min(window.innerHeight - 350, newY));
      setPos({
        x: newX,
        y: newY
      });
    };
    const handlePointerUp = upEvent => {
      try {
        el.releasePointerCapture(upEvent.pointerId);
      } catch { /* Capture may already have been released by the browser. */ }
      dragCleanup.current();
      try { localStorage.setItem("floatingVideoPos", JSON.stringify(posRef.current)); }
      catch { /* The current position remains available for this session. */ }
    };
    dragCleanup.current();
    dragCleanup.current = () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
  };
  return <div ref={containerRef} onPointerDown={handlePointerDown} className="fixed z-50 w-64 rounded-xl overflow-hidden bg-zinc-950 border border-zinc-800   cursor-grab active:cursor-grabbing hover:border-zinc-700 font-sans flex flex-col group" style={{
    left: `${pos.x}px`,
    top: `${pos.y}px`,
    height: "340px",
    touchAction: "none",
    visibility: hidden ? "hidden" : "visible",
    opacity: hidden ? 0 : 1,
    pointerEvents: hidden ? "none" : "auto",
    transform: hidden ? "scale(0.95)" : "scale(1)",
    transition: "opacity 0.2s, transform 0.2s, visibility 0.2s"
  }} title="Drag to move">
      <div className="flex flex-col w-full h-[calc(100%-32px)] bg-zinc-900 p-1 gap-1">
        
        
        <div className="flex-1 relative min-h-0 rounded-md overflow-hidden">
          <VideoTile stream={remoteStream} label="Remote" isMuted={false} isVideoOff={false} />
        </div>

        
        <div className={`relative min-h-0 rounded-md overflow-hidden transition-all duration-300 origin-bottom
            ${isLocalHidden ? 'flex-none h-0 opacity-0' : 'flex-1 opacity-100'}
          `}>
          <VideoTile stream={localStream} label="You" isMuted={isLocalMuted} isVideoOff={isLocalVideoOff} />
        </div>
      </div>

      
      <div onPointerDown={e => e.stopPropagation()} className="h-[32px] shrink-0 w-full flex items-center justify-between border-t border-zinc-800 bg-zinc-950 px-3 cursor-default">
        <span className="text-xs font-bold text-zinc-500 uppercase tracking-wide">
          Live Feed
        </span>
        
        <button onClick={() => setIsLocalHidden(!isLocalHidden)} className="flex items-center gap-1.5 px-2 py-1 rounded-md text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 transition-colors" title={isLocalHidden ? "Show my video" : "Hide my video"}>
          {isLocalHidden ? <FaEyeSlash size={12} /> : <FaEye size={12} />}
          <span className="text-xs font-bold uppercase tracking-wide leading-none">
            {isLocalHidden ? "Show Me" : "Hide Me"}
          </span>
        </button>
      </div>

    </div>;
}
