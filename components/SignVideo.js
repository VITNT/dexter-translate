"use client";

import { useEffect, useRef, useState } from "react";

export default function SignVideo({ src, signer, fallbackLabel, width, height, defer }) {
  const videoRef = useRef(null);
  const label = signer || fallbackLabel;
  const [started, setStarted] = useState(false);
  const [loop, setLoop] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    if (videoRef.current?.error) setUnavailable(true);
  }, []);

  function startVideo() {
    const video = videoRef.current;
    video.focus({ preventScroll: true });
    video.play().catch(() => {
      if (video.error) setUnavailable(true);
    });
  }

  function changeSpeed(rate) {
    const video = videoRef.current;
    video.defaultPlaybackRate = rate;
    video.playbackRate = rate;
  }

  return (
    <figure className="sign-detail-card sign-detail-video" style={{ "--sign-video-ratio": `${width} / ${height}` }}>
      <div className="sign-detail-player">
        {unavailable ? (
          <p className="sign-detail-video-error" role="status">Video unavailable</p>
        ) : (
          <>
            <video
              ref={videoRef}
              aria-label={label}
              src={src}
              width={width}
              height={height}
              loading={defer ? "lazy" : undefined}
              preload="metadata"
              controls
              playsInline
              loop={loop}
              onPlay={() => setStarted(true)}
              onRateChange={(event) => setSpeed(event.currentTarget.playbackRate)}
              onError={() => setUnavailable(true)}
            />
            {!started && (
              <button className="sign-detail-play" type="button" aria-label={`Play ${label}`} onClick={startVideo}>
                <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M8 4.5v15l12-7.5z" /></svg>
              </button>
            )}
          </>
        )}
      </div>
      {!unavailable && (
        <div className="sign-detail-controls" role="group" aria-label={`Playback options for ${label}`}>
          <button type="button" aria-pressed={loop} onClick={() => setLoop(!loop)}>Loop</button>
          <div className="sign-detail-speed" role="group" aria-label="Playback speed">
            <button type="button" aria-pressed={speed === 0.5} onClick={() => changeSpeed(0.5)}>Slow</button>
            <button type="button" aria-pressed={speed === 1} onClick={() => changeSpeed(1)}>Normal</button>
          </div>
        </div>
      )}
      {signer && <figcaption className="sign-detail-caption">{signer}</figcaption>}
    </figure>
  );
}
