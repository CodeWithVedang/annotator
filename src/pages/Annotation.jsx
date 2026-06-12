import React, { useState, useRef, useEffect } from 'react';
import Header from '../components/Header';
import VideoPlayer from '../components/VideoPlayer';
import AnnotationSidebar from '../components/AnnotationSidebar';

// Dynamically glob all video files from the public/videos/ directory
const videoModules = import.meta.glob('/public/videos/*.{mp4,webm,ogg}');
const VIDEO_FILES = Object.keys(videoModules).map((path) => path.replace('/public', ''));

export default function Annotation({ user, onLogout }) {
  const [videoUrl, setVideoUrl] = useState('');
  const [keyframes, setKeyframes] = useState([]);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPopup, setShowPopup] = useState(VIDEO_FILES.length === 0);

  const videoRef = useRef(null);

  // Load a random video on initial mount
  useEffect(() => {
    if (VIDEO_FILES.length > 0) {
      const randomIndex = Math.floor(Math.random() * VIDEO_FILES.length);
      setVideoUrl(VIDEO_FILES[randomIndex]);
    } else {
      setShowPopup(true);
    }
  }, []);

  // Regenerate keyframes when the video duration changes (or new video loads)
  useEffect(() => {
    if (duration > 0) {
      // Generate 3 to 5 random keyframes
      const count = Math.floor(Math.random() * 3) + 3; // 3, 4, or 5
      const generated = [];
      for (let i = 0; i < count; i++) {
        // Generate random time distributed across duration
        const timeVal = parseFloat((Math.random() * (duration - 2) + 1).toFixed(2));
        generated.push({
          id: Math.floor(100000 + Math.random() * 900000).toString(),
          time: timeVal,
          status: Math.random() > 0.4 ? 'Accepted' : 'Rejected',
        });
      }
      // Sort keyframes chronologically
      generated.sort((a, b) => a.time - b.time);
      setKeyframes(generated);
    }
  }, [duration, videoUrl]);

  // Video Navigation Handlers
  const handlePrevVideo = () => {
    loadRandomVideo();
  };

  const handleNextVideo = () => {
    loadRandomVideo();
  };

  const loadRandomVideo = () => {
    if (VIDEO_FILES.length === 0) {
      setShowPopup(true);
      return;
    }
    const others = VIDEO_FILES.filter((file) => file !== videoUrl);
    const randomFile = others.length > 0
      ? others[Math.floor(Math.random() * others.length)]
      : VIDEO_FILES[0];

    setVideoUrl(randomFile);
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.load();
    }
  };

  const handleBackward = () => {
    if (videoRef.current) {
      const targetTime = Math.max(0, videoRef.current.currentTime - 5);
      videoRef.current.currentTime = targetTime;
      setCurrentTime(targetTime);
    }
  };

  const handleForward = () => {
    if (videoRef.current) {
      const targetTime = Math.min(duration, videoRef.current.currentTime + 5);
      videoRef.current.currentTime = targetTime;
      setCurrentTime(targetTime);
    }
  };

  // Jump to specific keyframe time
  const handleKeyframeClick = (time) => {
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  // Set/Add keyframe
  const handleAddOrUpdateKeyframe = (status) => {
    if (VIDEO_FILES.length === 0) return;
    const threshold = 1.5; // seconds
    const closestIndex = keyframes.findIndex(
      (kf) => Math.abs(kf.time - currentTime) <= threshold
    );

    if (closestIndex !== -1) {
      // Update the status of existing keyframe
      const updated = [...keyframes];
      updated[closestIndex] = {
        ...updated[closestIndex],
        status,
      };
      setKeyframes(updated);
    } else {
      // Create a new keyframe at the current playback time
      const newKf = {
        id: Math.floor(100000 + Math.random() * 900000).toString(),
        time: parseFloat(currentTime.toFixed(2)),
        status,
      };
      const updated = [...keyframes, newKf].sort((a, b) => a.time - b.time);
      setKeyframes(updated);
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Top Header */}
      <Header user={user} onLogout={onLogout} />

      {/* Main split layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* LEFT SECTION (Large Video player and timeline) */}
        <main className="flex-1 p-3 flex flex-col justify-center overflow-y-auto">
          <div className="max-w-[1000px] w-full mx-auto my-auto">
            <VideoPlayer
              videoUrl={videoUrl}
              keyframes={keyframes}
              currentTime={currentTime}
              setCurrentTime={setCurrentTime}
              duration={duration}
              setDuration={setDuration}
              videoRef={videoRef}
              isPlaying={isPlaying}
              setIsPlaying={setIsPlaying}
            />
          </div>
        </main>

        {/* RIGHT SECTION (Small sidebar) */}
        <AnnotationSidebar
          videoUrl={videoUrl}
          keyframes={keyframes}
          currentTime={currentTime}
          onKeyframeClick={handleKeyframeClick}
          onGoodClick={() => handleAddOrUpdateKeyframe('Accepted')}
          onBadClick={() => handleAddOrUpdateKeyframe('Rejected')}
          onPrevVideo={handlePrevVideo}
          onNextVideo={handleNextVideo}
          onBackward={handleBackward}
          onForward={handleForward}
        />
      </div>

      {/* Center popup modal if videos directory is empty */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/85 flex items-center justify-center z-50 p-4 animate-none">
          <div className="panel-bg section-divider p-6 max-w-sm w-full rounded-sm text-center">
            <h2 className="text-sm font-semibold text-rose-500 uppercase tracking-wider mb-2">Videos Folder Empty</h2>
            <p className="text-xs text-zinc-400 mb-4 leading-relaxed">
              No video files were found in the <strong>public/videos/</strong> folder.
              Please add MP4, WebM, or Ogg files to that directory and restart/refresh the application.
            </p>
            <button
              onClick={() => setShowPopup(false)}
              className="px-4 py-1.5 bg-[rgba(255,255,255,0.02)] hover:opacity-95 text-zinc-300 border border-[rgba(255,255,255,0.02)] text-xs rounded-sm transition-none cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
