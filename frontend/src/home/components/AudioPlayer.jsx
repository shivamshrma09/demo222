import React, { useState, useEffect, useRef } from 'react'
import { FaPlay, FaPause } from 'react-icons/fa'
import { HiVolumeUp, HiVolumeOff } from 'react-icons/hi'

function AudioPlayer({ content = '' }) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [muted, setMuted] = useState(false);
  const uttRef = useRef(null);
  const intervalRef = useRef(null);
  const charIndexRef = useRef(0);

  const totalChars = content.length;

  const startProgress = () => {
    intervalRef.current = setInterval(() => {
      charIndexRef.current += 1;
      setProgress(Math.min((charIndexRef.current / totalChars) * 100, 100));
    }, 50);
  };

  const stopProgress = () => clearInterval(intervalRef.current);

  const handlePlay = () => {
    if (playing) {
      window.speechSynthesis.pause();
      stopProgress();
      setPlaying(false);
    } else {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
        startProgress();
        setPlaying(true);
      } else {
        window.speechSynthesis.cancel();
        charIndexRef.current = 0;
        setProgress(0);
        const utt = new SpeechSynthesisUtterance(content);
        utt.volume = muted ? 0 : 1;
        utt.onend = () => { setPlaying(false); setProgress(100); stopProgress(); };
        utt.onboundary = (e) => {
          charIndexRef.current = e.charIndex;
          setProgress((e.charIndex / totalChars) * 100);
        };
        uttRef.current = utt;
        window.speechSynthesis.speak(utt);
        startProgress();
        setPlaying(true);
      }
    }
  };

  const toggleMute = () => {
    if (uttRef.current) uttRef.current.volume = muted ? 1 : 0;
    setMuted(!muted);
  };

  useEffect(() => {
    return () => { window.speechSynthesis.cancel(); stopProgress(); };
  }, []);

  return (
    <div className='w-full bg-white text-black rounded-full px-4 py-3 flex items-center gap-3 mt-4 border border-neutral-500/30 max-w-md mx-auto'>
      {/* Play/Pause */}
      <button onClick={handlePlay} className='bg-black text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 hover:scale-105 transition'>
        {playing ? <FaPause className='text-sm'/> : <FaPlay className='text-sm ml-0.5'/>}
      </button>

      {/* Progress bar */}
      <div className='flex-1 flex flex-col gap-1'>
        <div className='w-full h-1 bg-neutral-600 rounded-full cursor-pointer relative'>
          <div className='h-1 bg-black rounded-full transition-all' style={{ width: `${progress}%` }}></div>
          <div className='absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-black rounded-full shadow' style={{ left: `calc(${progress}% - 4px)` }}></div>
        </div>
        <p className='text-xs text-neutral-400 line-clamp-1'>{content}</p>
      </div>

      {/* Mute */}
      <button onClick={toggleMute} className='text-neutral-400 hover:text-black transition flex-shrink-0'>
        {muted ? <HiVolumeOff className='text-xl'/> : <HiVolumeUp className='text-xl'/>}
      </button>
    </div>
  )
}

export default AudioPlayer
