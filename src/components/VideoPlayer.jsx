import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause } from 'lucide-react';

export default function VideoPlayer({
  videoUrl,
  keyframes,
  currentTime,
  setCurrentTime,
  duration,
  setDuration,
  videoRef,
  isPlaying,
  setIsPlaying,
}) {
  const timelineRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  // Toggle Play/Pause
  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play().catch((err) => console.log('Video play interrupted:', err));
    }
  };

  // Sync state with HTML5 video player events
  const handleTimeUpdate = () => {
    if (!isDragging && videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleDurationChange = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration || 0);
    }
  };

  const handlePlay = () => setIsPlaying(true);
  const handlePause = () => setIsPlaying(false);

  // Scrubber dragging logic
  const handleMouseDown = (e) => {
    if (!timelineRef.current || !videoRef.current || duration === 0) return;
    setIsDragging(true);
    updateTimeFromPosition(e.clientX);
  };

  const updateTimeFromPosition = (clientX) => {
    if (!timelineRef.current || !videoRef.current || duration === 0) return;
    const rect = timelineRef.current.getBoundingClientRect();
    const pos = (clientX - rect.left) / rect.width;
    const percentage = Math.max(0, Math.min(1, pos));
    const targetTime = percentage * duration;
    videoRef.current.currentTime = targetTime;
    setCurrentTime(targetTime);
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e) => {
      updateTimeFromPosition(e.clientX);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, duration]);

  // Format time (e.g. 02:15)
  const formatTime = (time) => {
    if (isNaN(time)) return '00:00';
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    const ms = Math.floor((time % 1) * 10);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms}`;
  };

  // Playhead percentage for styling
  const playheadPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  // Generate ruler tick marks
  const tickCount = 20;
  const ticks = Array.from({ length: tickCount + 1 }, (_, i) => i);

  return (
    <div className="flex flex-col panel-bg border border-[rgba(255,255,255,0.03)] rounded-sm overflow-hidden select-none">
      {/* Video Box */}
      <div className="relative aspect-video item-bg flex items-center justify-center border-b border-[rgba(255,255,255,0.03)]">
        {videoUrl ? (
          <video
            ref={videoRef}
            src={videoUrl}
            onTimeUpdate={handleTimeUpdate}
            onDurationChange={handleDurationChange}
            onLoadedMetadata={handleDurationChange}
            onPlay={handlePlay}
            onPause={handlePause}
            onClick={togglePlay}
            className="max-h-full max-w-full cursor-pointer object-contain"
            playsInline
          />
        ) : (
          <span className="text-zinc-650 text-xs font-mono">No Video Loaded</span>
        )}
        {/* Play Overlay Button if paused */}
        {!isPlaying && videoUrl && (
          <button
            onClick={togglePlay}
            className="absolute inset-0 m-auto w-14 h-14 bg-[rgba(0,0,0,0.5)] border border-[rgba(255,255,255,0.03)] flex items-center justify-center rounded-full hover:opacity-95 text-white cursor-pointer"
          >
            <Play size={24} className="ml-1 fill-white" />
          </button>
        )}
      </div>

      {/* Timeline Controls and Info */}
      <div className="panel-bg p-2 flex items-center justify-between text-xs text-[rgba(234,244,255,0.7)] border-b border-[rgba(255,255,255,0.03)]">
        <div className="flex items-center gap-2">
          <button
            onClick={togglePlay}
            className="p-1 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.03)] hover:opacity-95 rounded-sm text-[rgba(234,244,255,0.85)] cursor-pointer"
          >
            {isPlaying ? <Pause size={14} className="fill-zinc-300" /> : <Play size={14} className="fill-zinc-300" />}
          </button>
          <span className="font-mono text-zinc-300">
            {formatTime(currentTime)} <span className="text-zinc-650">/</span> {formatTime(duration)}
          </span>
        </div>
        <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500">
          Source: {videoUrl ? videoUrl.split('/').pop() : 'none'}
        </span>
      </div>

      {/* Editor Timeline Track */}
      <div className="panel-bg p-1.5 select-none">
        {/* Ruler area with ticks */}
        <div className="relative h-4 mb-1 select-none pointer-events-none">
          <div className="absolute inset-0 flex justify-between px-1">
            {ticks.map((t) => (
              <div key={t} className="flex flex-col items-center">
                <div className={`w-[1px] bg-zinc-700 ${t % 5 === 0 ? 'h-3' : 'h-1.5'}`} />
                {t % 5 === 0 && (
                  <span className="text-[8px] font-mono text-zinc-500 mt-0.5 leading-none">
                    {duration > 0 ? Math.round((t / tickCount) * duration) + 's' : ''}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Scrubber track container */}
        <div
          ref={timelineRef}
          onMouseDown={handleMouseDown}
          className="relative h-6 bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)] rounded-sm cursor-col-resize select-none overflow-hidden"
        >
          {/* Background shading for playback progress */}
          <div
            className="absolute top-0 bottom-0 left-0 bg-[rgba(30,144,255,0.18)]"
            style={{ width: `${playheadPercent}%` }}
          />

          {/* Keyframe Markers */}
          {keyframes.map((kf) => {
            const percentage = duration > 0 ? (kf.time / duration) * 100 : 0;
            return (
              <div
                key={kf.id}
                onClick={(e) => {
                  e.stopPropagation();
                  if (videoRef.current) {
                    videoRef.current.currentTime = kf.time;
                    setCurrentTime(kf.time);
                  }
                }}
                className={`absolute top-0 bottom-0 w-[4px] z-20 cursor-pointer border-r border-black/35 hover:scale-x-125 transition-none ${
                  kf.status === 'Accepted' ? 'bg-emerald-500' : 'bg-rose-500'
                }`}
                style={{ left: `calc(${percentage}% - 2px)` }}
              />
            );
          })}

          {/* Playhead Scrubber Scrubber indicator (Red vertical line) */}
          <div
            className="absolute top-0 bottom-0 w-[2px] bg-rose-600 z-30 pointer-events-none"
            style={{ left: `${playheadPercent}%` }}
          >
            {/* Pentagon playhead handle */}
            <div className="absolute top-0 -left-[5px] w-[12px] h-[10px] bg-rose-600" style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 60%, 50% 100%, 0% 60%)' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
