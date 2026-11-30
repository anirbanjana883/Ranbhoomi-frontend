export const GLOBAL_STYLES = `
  .highlight-row { animation: highlightPulse 2s ease-out; }
  @keyframes highlightPulse {
    0%,20% { background-color: rgba(234,88,12,0.15); }
    100%   { background-color: transparent; }
  }
  .topic-enter { animation: topicSlide 0.18s ease-out; }
  @keyframes topicSlide {
    from { opacity:0; transform:translateY(-4px); }
    to   { opacity:1; transform:translateY(0); }
  }
  .custom-scrollbar::-webkit-scrollbar        { width:5px; height:5px; }
  .custom-scrollbar::-webkit-scrollbar-track  { background:transparent; }
  .custom-scrollbar::-webkit-scrollbar-thumb  { background:#27272a; border-radius:99px; }
  .custom-scrollbar::-webkit-scrollbar-thumb:hover { background:#3f3f46; }
`;
