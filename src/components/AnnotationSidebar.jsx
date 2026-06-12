import React, { useState, useEffect } from 'react';
import { ThumbsUp, Trash2, SkipBack, SkipForward, ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';
import egoBehaviourData from '../data/egoBehaviour.json';

export default function AnnotationSidebar({
  keyframes,
  currentTime,
  onKeyframeClick,
  onGoodClick,
  onBadClick,
  onPrevVideo,
  onNextVideo,
  onBackward,
  onForward,
  videoUrl,
}) {
  const [comment, setComment] = useState('');
  const [commentsLog, setCommentsLog] = useState([]);
  // Initialize with a random entry immediately on mount
  const [egoBehaviour, setEgoBehaviour] = useState(() => {
    const randomIndex = Math.floor(Math.random() * egoBehaviourData.length);
    return egoBehaviourData[randomIndex];
  });
  const [hint, setHint] = useState('');
  const [showCompletePopup, setShowCompletePopup] = useState(false);

  // Re-randomize "EFFECT ON EGO BEHAVIOUR" every time the video changes
  useEffect(() => {
    if (egoBehaviourData.length > 0) {
      const randomIndex = Math.floor(Math.random() * egoBehaviourData.length);
      setEgoBehaviour(egoBehaviourData[randomIndex]);
    }
  }, [videoUrl]);

  // Complete: show success popup then auto-advance to next video
  const handleComplete = () => {
    setShowCompletePopup(true);
    setTimeout(() => {
      setShowCompletePopup(false);
      onNextVideo();
    }, 1800);
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setCommentsLog([...commentsLog, { time: currentTime, text: comment }]);
    setComment('');
  };

  // Helper to format timestamp
  const formatTime = (time) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <aside className="w-[340px] panel-border panel-bg flex flex-col h-full overflow-y-auto select-none text-xs">

      {/* COMPLETE BUTTON */}
      <div className="p-3 section-divider">
        <button
          onClick={handleComplete}
          className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-semibold py-2.5 rounded-sm border border-emerald-500 transition-colors cursor-pointer text-[12px] tracking-wide uppercase"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          Complete &amp; Next Video
        </button>
      </div>

      {/* SUCCESS POPUP OVERLAY */}
      {showCompletePopup && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-[#1e1e1e] border border-emerald-700 rounded-sm px-8 py-6 flex flex-col items-center gap-3 shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-emerald-900/60 border border-emerald-600 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <p className="text-emerald-400 text-[13px] font-semibold uppercase tracking-wider">Annotation Submitted</p>
            <p className="text-zinc-500 text-[11px]">Loading next video…</p>
          </div>
        </div>
      )}

      {/* SECTION 1: KEYFRAME LIST */}
      <div className="p-3 border-b border-[#2d2d2d]">
        <h3 className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-2">
          Keyframes
        </h3>
        <div className="space-y-1 max-h-[140px] overflow-y-auto pr-1">
          {keyframes.length === 0 ? (
            <p className="text-zinc-650 italic text-[11px] py-2">No keyframes generated.</p>
          ) : (
            keyframes.map((kf) => (
              <div
                key={kf.id}
                onClick={() => onKeyframeClick(kf.time)}
                className="flex items-center justify-between p-1.5 item-bg border border-[rgba(255,255,255,0.03)] hover:opacity-95 cursor-pointer rounded-sm"
              >
                <span className="font-mono text-zinc-300">
                  Keyframe (#{kf.id})
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="text-[9px] text-zinc-500 font-mono">
                    {formatTime(kf.time)}
                  </span>
                  <span
                    className={`px-1.5 py-0.5 rounded-sm text-[9px] font-medium ${
                      kf.status === 'Accepted'
                        ? 'bg-emerald-950/60 text-emerald-450 border border-emerald-800'
                        : 'bg-rose-955/60 text-rose-450 border border-rose-800'
                    }`}
                  >
                    {kf.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* SECTION 2: ACTION BUTTONS */}
      <div className="p-3 section-divider">
        <h3 className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-2">
          Action Buttons
        </h3>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={onGoodClick}
            className="flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-650 text-white font-medium py-2 rounded-sm border border-emerald-600 transition-none cursor-pointer"
          >
            <ThumbsUp size={14} />
            <span>Good</span>
          </button>
          <button
            onClick={onBadClick}
            className="flex items-center justify-center gap-2 bg-rose-700 hover:bg-rose-650 text-white font-medium py-2 rounded-sm border border-rose-600 transition-none cursor-pointer"
          >
            <Trash2 size={14} />
            <span>Bad</span>
          </button>
        </div>
      </div>

      {/* SECTION 3: VIDEO NAVIGATION */}
      <div className="p-3 section-divider">
        <h3 className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-2">
          Video Navigation
        </h3>
        <div className="grid grid-cols-4 gap-1">
          <button
            onClick={onPrevVideo}
            className="flex items-center justify-center bg-[#252525] border border-[#333] hover:bg-zinc-800 text-zinc-300 py-1.5 rounded-sm transition-none cursor-pointer text-[10px]"
            title="Previous Video"
          >
            <SkipBack size={12} />
          </button>
          <button
            onClick={onBackward}
            className="flex items-center justify-center bg-[#252525] border border-[#333] hover:bg-zinc-800 text-zinc-300 py-1.5 rounded-sm transition-none cursor-pointer text-[10px]"
            title="Backward 5s"
          >
            <ChevronLeft size={12} />
          </button>
          <button
            onClick={onForward}
            className="flex items-center justify-center bg-[#252525] border border-[#333] hover:bg-zinc-800 text-zinc-300 py-1.5 rounded-sm transition-none cursor-pointer text-[10px]"
            title="Forward 5s"
          >
            <ChevronRight size={12} />
          </button>
          <button
            onClick={onNextVideo}
            className="flex items-center justify-center bg-[#252525] border border-[#333] hover:bg-zinc-800 text-zinc-300 py-1.5 rounded-sm transition-none cursor-pointer text-[10px]"
            title="Next Video"
          >
            <SkipForward size={12} />
          </button>
        </div>
      </div>

      {/* SECTION 4: COMMENT SECTION */}
      <div className="p-3 section-divider">
        <h3 className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-2">
          Comment Section
        </h3>
        <form onSubmit={handleCommentSubmit} className="space-y-2">
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Add comments about current frame..."
            className="w-full bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)] text-zinc-300 p-2 rounded-sm h-14 resize-none placeholder-zinc-600 focus:border-zinc-500 text-[11px] font-sans"
          />
          <button
            type="submit"
            className="w-full bg-zinc-700 hover:bg-zinc-650 text-white font-medium py-1.5 rounded-sm border border-zinc-600 transition-none cursor-pointer flex items-center justify-center gap-1.5"
          >
            <MessageSquare size={12} />
            <span>Comment</span>
          </button>
        </form>

        {/* Small log of comments added in this session */}
        {commentsLog.length > 0 && (
          <div className="mt-2 space-y-1 max-h-[80px] overflow-y-auto pr-1">
            {commentsLog.map((c, i) => (
              <div key={i} className="text-[10px] text-zinc-400 bg-[rgba(255,255,255,0.01)] p-1 border border-[rgba(255,255,255,0.02)] rounded-sm">
                <span className="font-mono text-zinc-550 mr-1">[{formatTime(c.time)}]</span>
                {c.text}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* SECTION 5: EFFECT ON EGO BEHAVIOUR */}
      <div className="p-3 section-divider">
        <h3 className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1">
          Effect on Ego Behaviour
        </h3>
        <textarea
          value={egoBehaviour}
          readOnly
          placeholder="No behaviour loaded"
          className="w-full bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)] text-zinc-400 p-2 rounded-sm h-16 resize-none placeholder-zinc-650 text-[11px] font-sans cursor-not-allowed select-text focus:outline-none"
        />
      </div>

      {/* SECTION 6: HINT BOX */}
      <div className="p-3">
        <h3 className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1">
          Hint
        </h3>
        <textarea
          value={hint}
          onChange={(e) => setHint(e.target.value)}
          placeholder="Type labeling instructions, context, or cues here..."
          className="w-full bg-[#252525] border border-[#333] text-zinc-300 p-2 rounded-sm h-16 resize-none placeholder-zinc-600 focus:border-zinc-500 text-[11px] font-sans"
        />
      </div>

    </aside>
  );
}
