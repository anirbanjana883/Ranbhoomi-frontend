import { peerConnectionConfig } from '../data/InterviewRoom/peerConnectionConfig';
export function openPeerConnection({
  remoteSocketId,
  stream,
  connections,
  onStream,
  onCandidate
}) {
  const connection = new RTCPeerConnection(peerConnectionConfig);
  stream?.getTracks().forEach(track => connection.addTrack(track, stream));
  connection.ontrack = event => onStream(remoteSocketId, event.streams[0]);
  connection.onicecandidate = event => {
    if (event.candidate) onCandidate(remoteSocketId, event.candidate);
  };
  connections.set(remoteSocketId, connection);
  return connection;
}
