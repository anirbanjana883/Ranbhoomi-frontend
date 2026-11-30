export const formatTime = date => new Date(date).toLocaleTimeString("en-US", {
  hour12: false,
  hour: "2-digit",
  minute: "2-digit"
});
