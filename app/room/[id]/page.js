"use client";

import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import Peer from "peerjs";
import { useRouter } from "next/navigation";
import "./room.css";

export default function VideoRoom({ params }) {
  const router = useRouter();
  const [roomId, setRoomId] = useState(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoDisabled, setIsVideoDisabled] = useState(false);
  
  const myVideoRef = useRef(null);
  const peersRef = useRef({});
  const socketRef = useRef(null);
  const peerRef = useRef(null);
  const myStreamRef = useRef(null);

  // We unwrap params Promise in a useEffect or similar since Next 15+ async params
  useEffect(() => {
    async function resolveParams() {
      const resolved = await params;
      setRoomId(resolved.id);
    }
    resolveParams();
  }, [params]);

  useEffect(() => {
    if (!roomId) return;

    // Connect to custom Socket.io server
    socketRef.current = io("/", { path: "/api/socket" });
    
    // Initialize WebRTC Peer
    peerRef.current = new Peer(undefined, {
      host: '/',
      port: 3000,
      path: '/api/peer'
    });

    const initWebRTC = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });
        
        myStreamRef.current = stream;
        
        if (myVideoRef.current) {
          myVideoRef.current.srcObject = stream;
        }

        peerRef.current.on('open', id => {
          socketRef.current.emit('join-room', roomId, id);
        });

        // When a new user connects
        socketRef.current.on('user-connected', userId => {
          connectToNewUser(userId, stream);
        });

        // Answer incoming calls
        peerRef.current.on('call', call => {
          call.answer(stream);
          const videoElement = document.createElement('video');
          videoElement.className = 'remote-video glass shadow-md';
          
          call.on('stream', userVideoStream => {
            addVideoStream(videoElement, userVideoStream, call.peer);
          });
          
          // Store peer for cleanup
          peersRef.current[call.peer] = call;
          
          call.on('close', () => {
            videoElement.remove();
          });
        });

        socketRef.current.on('user-disconnected', userId => {
          if (peersRef.current[userId]) {
            peersRef.current[userId].close();
            const videoEl = document.getElementById(`video-${userId}`);
            if (videoEl) videoEl.remove();
          }
        });

      } catch (err) {
        console.error("Failed to get local stream", err);
      }
    };

    initWebRTC();

    return () => {
      if (myStreamRef.current) {
        myStreamRef.current.getTracks().forEach(track => track.stop());
      }
      if (socketRef.current) socketRef.current.disconnect();
      if (peerRef.current) peerRef.current.destroy();
    };
  }, [roomId]);

  function connectToNewUser(userId, stream) {
    const call = peerRef.current.call(userId, stream);
    const videoElement = document.createElement('video');
    videoElement.className = 'remote-video glass shadow-md';
    
    call.on('stream', userVideoStream => {
      addVideoStream(videoElement, userVideoStream, userId);
    });

    call.on('close', () => {
      videoElement.remove();
    });

    peersRef.current[userId] = call;
  }

  function addVideoStream(video, stream, id) {
    video.srcObject = stream;
    video.id = `video-${id}`;
    video.autoplay = true;
    video.playsInline = true;
    
    // Add to grid
    const videoGrid = document.getElementById('video-grid');
    if (videoGrid && !document.getElementById(`video-${id}`)) {
      videoGrid.append(video);
    }
  }

  const toggleMute = () => {
    if (myStreamRef.current) {
      const audioTrack = myStreamRef.current.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        setIsMuted(!audioTrack.enabled);
      }
    }
  };

  const toggleVideo = () => {
    if (myStreamRef.current) {
      const videoTrack = myStreamRef.current.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        setIsVideoDisabled(!videoTrack.enabled);
      }
    }
  };

  const leaveRoom = () => {
    router.push('/dashboard');
  };

  return (
    <div className="room-container bg-surface">
      <header className="room-header glass align-between">
        <h2 className="text-gradient">Classroom: {roomId}</h2>
        <div className="status-badge flex-center">
          <span className="dot"></span> Live Session
        </div>
      </header>

      <div className="video-area">
        <div id="video-grid" className="video-grid">
          {/* Local Video */}
          <div className="video-wrapper">
             <video 
               className="local-video glass shadow-md" 
               ref={myVideoRef} 
               autoPlay 
               playsInline 
               muted 
             />
             <div className="video-label">You</div>
          </div>
        </div>
      </div>

      <div className="controls-bar glass">
        <button 
          onClick={toggleMute} 
          className={`control-btn ${isMuted ? 'btn-danger' : 'btn-secondary'}`}
        >
          {isMuted ? '🔇 Unmute' : '🎙️ Mute'}
        </button>
        <button 
          onClick={toggleVideo} 
          className={`control-btn ${isVideoDisabled ? 'btn-danger' : 'btn-secondary'}`}
        >
          {isVideoDisabled ? '🚫 Enable Video' : '📷 Disable Video'}
        </button>
        <button onClick={leaveRoom} className="control-btn btn-danger leave-btn">
          ❌ Leave Classroom
        </button>
      </div>
    </div>
  );
}
