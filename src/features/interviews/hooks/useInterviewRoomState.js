import useElapsedSeconds from '../../../shared/hooks/useElapsedSeconds';
import useMediaControls from './useMediaControls';
import { useCallback, useRef, useState, useEffect } from 'react';
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { serverUrl } from "../../../api/axios.js";
import { toast } from "react-hot-toast";
import { openPeerConnection } from '../services/peerConnection';
import useInterviewSubmission from './useInterviewSubmission';
import io from "socket.io-client";
export default function useInterviewRoomState() {
  const {
    roomID
  } = useParams();
  const navigate = useNavigate();
  const socket = useRef(null);
  const peerConnections = useRef(new Map());
  const [localStream, setLocalStream] = useState(null);
  const {
    isMuted,
    isVideoOff,
    setIsMuted,
    setIsVideoOff,
    toggleMute,
    toggleVideo
  } = useMediaControls(localStream);
  const secondsElapsed = useElapsedSeconds();
  const [remoteStreams, setRemoteStreams] = useState({});
  const [loading, setLoading] = useState(true);
  const [hideVideoTiles, setHideVideoTiles] = useState(false);
  const [role, setRole] = useState(null);
  const [problem, setProblem] = useState(null);
  const [code, setCode] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [activeTab, setActiveTab] = useState("coding");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  const handleSubmit = useInterviewSubmission({
    problem,
    code,
    selectedLanguage,
    setIsSubmitting,
    setSubmissionResult
  });
  useEffect(() => {
    (async () => {
      try {
        const response = await axios.get(`${serverUrl}/api/interview/${roomID}`, {
          withCredentials: true
        });
        const session = response.data.data;
        setRole(session.role);
        if (session.code) setCode(session.code);
        if (session.language) setSelectedLanguage(session.language);
        if (session.problem) {
          setProblem(session.problem);
          if (!session.code && session.problem.starterCode?.length > 0) {
            setSelectedLanguage(session.problem.starterCode[0].language);
            setCode(session.problem.starterCode[0].code);
          }
        }
      } catch (err) {
        toast.error(err?.response?.data?.message || "Failed to set up room.");
        return navigate("/interview");
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true
        });
        setLocalStream(stream);
      } catch (mediaErr) {
        console.warn("Camera/Mic access denied:", mediaErr);
        toast.error("Joining without camera/mic.");
        setIsVideoOff(true);
        setIsMuted(true);
      } finally {
        setLoading(false);
      }
    })();
  }, [roomID, navigate, setIsMuted, setIsVideoOff]);
  const createPeerConnection = useCallback(remoteSocketId => {
    return openPeerConnection({
      remoteSocketId,
      stream: localStream,
      connections: peerConnections.current,
      onStream: (id, stream) => setRemoteStreams(previous => ({
        ...previous,
        [id]: stream
      })),
      onCandidate: (target, candidate) => socket.current?.emit('ice-candidate', {
        target,
        candidate
      })
    });
  }, [localStream]);
  useEffect(() => {
    if (!role) return;
    const connections = peerConnections.current;
    socket.current = io(serverUrl, {
      withCredentials: true
    });
    socket.current.emit("join-room", roomID);
    socket.current.on("unauthorized-room", data => {
      toast.error(data.message);
      navigate("/interview");
    });
    const handleUserJoined = async ({
      socketId
    }) => {
      toast.success("User connected to the session!");
      const pc = createPeerConnection(socketId);
      if (!pc) return;
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      socket.current.emit("offer", {
        target: socketId,
        offer
      });
    };
    const handleOfferReceived = async ({
      offer,
      sender
    }) => {
      const pc = createPeerConnection(sender);
      if (!pc) return;
      await pc.setRemoteDescription(new RTCSessionDescription(offer));
      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);
      socket.current.emit("answer", {
        target: sender,
        answer
      });
    };
    socket.current.on("user-joined", handleUserJoined);
    socket.current.on("offer-received", handleOfferReceived);
    socket.current.on("answer-received", async ({
      answer,
      sender
    }) => {
      const pc = peerConnections.current.get(sender);
      if (pc) await pc.setRemoteDescription(new RTCSessionDescription(answer));
    });
    socket.current.on("ice-candidate-received", async ({
      candidate,
      sender
    }) => {
      const pc = peerConnections.current.get(sender);
      try {
        if (pc && candidate) {
          await pc.addIceCandidate(new RTCIceCandidate(candidate));
        }
      } catch (err) {
        console.warn("ICE candidate error", err);
      }
    });
    socket.current.on("user-disconnected", ({
      socketId
    }) => {
      toast.error("User disconnected from the session.");
      if (peerConnections.current.has(socketId)) {
        peerConnections.current.get(socketId).close();
        peerConnections.current.delete(socketId);
      }
      setRemoteStreams(prev => {
        const updatedStreams = {
          ...prev
        };
        delete updatedStreams[socketId];
        return updatedStreams;
      });
    });
    socket.current.on("code-changed", ({
      code: newCode
    }) => setCode(newCode));
    socket.current.on("language-changed", ({
      language
    }) => setSelectedLanguage(language));
    socket.current.on("tab-changed", ({
      tab
    }) => setActiveTab(tab));
    socket.current.on("problem-selected", ({
      problem: newProblem
    }) => {
      if (!newProblem) return;
      setProblem(newProblem);
      if (newProblem.starterCode?.length > 0) {
        setSelectedLanguage(newProblem.starterCode[0].language);
        setCode(newProblem.starterCode[0].code);
      }
      setIsModalOpen(false);
      toast.success(`Interviewer loaded: ${newProblem.title}`);
    });
    socket.current.on("run_result", data => {
      setIsRunning(false);
      setIsSubmitting(false);
      setSubmissionResult(data);
    });
    socket.current.on("run_error", () => {
      setIsRunning(false);
      setIsSubmitting(false);
    });
    return () => {
      socket.current?.disconnect();
      connections.forEach(pc => pc.close());
      connections.clear();
    };
  }, [roomID, role, localStream, navigate, createPeerConnection]);
  useEffect(() => () => {
    localStream?.getTracks().forEach(track => track.stop());
  }, [localStream]);
  const handleEditorChange = val => {
    const newCode = val || "";
    setCode(newCode);
    socket.current?.emit("code-change", {
      roomID,
      code: newCode
    });
  };
  const handleLanguageChange = e => {
    const lang = e.target.value;
    setSelectedLanguage(lang);
    socket.current?.emit("language-change", {
      roomID,
      language: lang
    });
    const starter = problem?.starterCode?.find(s => s.language === lang);
    const newCode = starter ? starter.code : `// No starter code for ${lang}`;
    setCode(newCode);
    socket.current?.emit("code-change", {
      roomID,
      code: newCode
    });
  };
  const handleRunCode = () => {
    if (!code.trim()) return toast.error("Code cannot be empty.");
    setIsRunning(true);
    socket.current?.emit("run_code", {
      roomID,
      slug: problem?.slug,
      language: selectedLanguage,
      code: code
    });
  };
  const handleLeave = async () => {
    if (role === "interviewer") {
      try {
        await axios.patch(`${serverUrl}/api/interview/${roomID}/end`, {}, {
          withCredentials: true
        });
        toast.success("Interview completed and archived.");
      } catch {
        toast.error("Failed to cleanly close interview session.");
      }
    }
    socket.current?.disconnect();
    localStream?.getTracks().forEach(t => t.stop());
    navigate("/interview");
  };
  const activeRemoteStream = Object.values(remoteStreams)[0] || null;
  return {
    loading,
    problem,
    activeTab,
    handleRunCode,
    isRunning,
    isSubmitting,
    role,
    handleSubmit,
    setIsModalOpen,
    selectedLanguage,
    code,
    handleLanguageChange,
    handleEditorChange,
    setCode,
    submissionResult,
    socket,
    roomID,
    localStream,
    activeRemoteStream,
    isMuted,
    isVideoOff,
    hideVideoTiles,
    setActiveTab,
    secondsElapsed,
    toggleMute,
    toggleVideo,
    setHideVideoTiles,
    handleLeave,
    isModalOpen
  };
}
