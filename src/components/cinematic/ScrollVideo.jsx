import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../../data/portfolio';

/**
 * Modular scroll-controlled video & visual reel renderer.
 * - If `src` is provided and loads, maps `progress` (0..1) to `video.currentTime`.
 * - For `mode === 'about'` without a video file, renders the 3D student avatar
 *   centered in a pure black cinematic reel with scroll-synced scale/motion.
 * - For project modes without a video file, renders a 60fps scroll-scrubbed
 *   Black & White editorial HTML5 Canvas sequence.
 */
export default function ScrollVideo({
  src = '',
  poster = '',
  progress = 0,
  mode = 'about',
  label = 'SCENE REEL',
  className = '',
}) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const useRealVideo = Boolean(src) && !videoFailed;
  const isAboutAvatar = mode === 'about' && !useRealVideo;

  useEffect(() => {
    if (!useRealVideo || !videoReady || !videoRef.current) return;
    const video = videoRef.current;
    if (Number.isFinite(video.duration) && video.duration > 0) {
      const targetTime = Math.min(Math.max(progress, 0), 1) * video.duration;
      if (Math.abs(video.currentTime - targetTime) > 0.03) {
        video.currentTime = targetTime;
      }
    }
  }, [progress, useRealVideo, videoReady]);

  useEffect(() => {
    if (useRealVideo || isAboutAvatar) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = canvas.clientWidth || 720;
    const height = canvas.clientHeight || 440;
    if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    drawEditorialFrame(ctx, width, height, Math.min(Math.max(progress, 0), 1), mode);
    ctx.restore();
  }, [progress, mode, useRealVideo, isAboutAvatar]);

  const clamped = Math.min(Math.max(progress, 0), 1);
  const formattedTime = `00:${String(Math.floor(clamped * 24)).padStart(2, '0')}`;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/15 bg-[#000000] shadow-[0_24px_60px_rgba(0,0,0,0.85)] ${className}`}
    >
      {useRealVideo ? (
        <video
          ref={videoRef}
          src={src}
          poster={poster || undefined}
          muted
          playsInline
          preload="metadata"
          onLoadedMetadata={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : isAboutAvatar ? (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#000000]">
          {/* Very minimal dark grid */}
          <div
            aria-hidden="true"
            className="bg-editorial-paper pointer-events-none absolute inset-0 opacity-60"
          />

          {/* Subtle ambient particles */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <span className="absolute top-1/4 left-1/5 h-1 w-1 rounded-full bg-white/30" />
            <span className="absolute top-1/3 right-1/4 h-1 w-1 rounded-full bg-white/25" />
            <span className="absolute bottom-1/4 left-1/3 h-1 w-1 rounded-full bg-white/20" />
            <span className="absolute right-1/5 bottom-1/3 h-1 w-1 rounded-full bg-white/30" />
          </div>

          {/* Scroll-synced + floating 3D cartoon avatar */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              transform: `translate3d(0, ${(0.5 - clamped) * 20}px, 0) scale(${
                0.94 + clamped * 0.14
              }) rotate(${(clamped - 0.5) * 4}deg)`,
            }}
            className="relative z-10 flex h-full w-full items-center justify-center p-4 transition-transform duration-100 ease-out"
          >
            <img
              src={PROFILE.avatarUrl}
              alt="Yash Yaduvanshi 3D cartoon student developer avatar"
              className="h-full max-h-[92%] w-auto max-w-[85%] object-contain select-none [mask-image:radial-gradient(ellipse_at_center,black_62%,transparent_100%)]"
            />
          </motion.div>
        </div>
      ) : (
        <canvas
          ref={canvasRef}
          aria-label={`${label} interactive scroll visualization`}
          className="block h-full w-full"
        />
      )}

      {/* Subtle bottom gradient for HUD legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 to-transparent"
      />

      {/* Minimal Editorial HUD */}
      <div className="pointer-events-none absolute right-4 bottom-3.5 left-4 flex items-center justify-between font-mono text-[10px] tracking-widest text-[#B0B0B0] uppercase">
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-white" />
          {label}
        </span>
        <span>{formattedTime} / 00:24</span>
      </div>

      {/* Scrub Progress Track */}
      <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] bg-white/15">
        <div
          className="h-full bg-white transition-[width] duration-75"
          style={{ width: `${Math.round(clamped * 100)}%` }}
        />
      </div>
    </div>
  );
}

function drawEditorialFrame(ctx, w, h, p, mode) {
  ctx.fillStyle = '#0A0A0A';
  ctx.fillRect(0, 0, w, h);

  const zoom = 1 + p * 0.25;
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.scale(zoom, zoom);
  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  ctx.lineWidth = 1;
  const step = 48;
  for (let x = -w; x <= w; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, -h);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = -h; y <= h; y += step) {
    ctx.beginPath();
    ctx.moveTo(-w, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.restore();

  if (mode === 'parking') {
    drawParkingScene(ctx, w, h, p);
  } else if (mode === 'campus') {
    drawCampusScene(ctx, w, h, p);
  } else if (mode === 'sentiment') {
    drawSentimentScene(ctx, w, h, p);
  } else if (mode === 'vehicle') {
    drawVehicleScene(ctx, w, h, p);
  } else if (mode === 'dustbin') {
    drawDustbinScene(ctx, w, h, p);
  }
}

function drawParkingScene(ctx, w, h, p) {
  const padX = w * 0.1;
  const padY = h * 0.16;
  const cols = 4;
  const rows = 2;
  const slotW = (w * 0.56) / cols - 12;
  const slotH = (h * 0.56) / rows - 12;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c;
      const x = padX + c * (slotW + 12);
      const y = padY + r * (slotH + 14);
      const active = p > idx * 0.1;
      const booked = idx === 2 || idx === 5;
      ctx.fillStyle = booked
        ? 'rgba(59, 130, 246, 0.22)'
        : active
        ? 'rgba(255, 255, 255, 0.1)'
        : 'rgba(255, 255, 255, 0.03)';
      ctx.strokeStyle = booked
        ? '#60A5FA'
        : active
        ? '#FFFFFF'
        : 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(x, y, slotW, slotH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '600 11px monospace';
      ctx.fillText(`BAY ${r === 0 ? 'A' : 'B'}-0${c + 1}`, x + 10, y + 24);
    }
  }

  const qrX = w * 0.71;
  const qrY = h * 0.18;
  const qrSize = Math.min(w * 0.2, h * 0.48);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.strokeRect(qrX, qrY, qrSize, qrSize);

  const scanY = qrY + ((p * 2) % 1) * qrSize;
  ctx.strokeStyle = '#60A5FA';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(qrX, scanY);
  ctx.lineTo(qrX + qrSize, scanY);
  ctx.stroke();

  ctx.fillStyle = '#EAEAEA';
  ctx.font = '600 11px monospace';
  ctx.fillText('QR VERIFIED • ₹60', qrX, qrY + qrSize + 24);
}

function drawCampusScene(ctx, w, h, p) {
  const cardW = w * 0.24;
  const cardH = h * 0.5;
  const gap = w * 0.04;
  const startX = w * 0.1 + (0.5 - p) * 36;

  for (let i = 0; i < 3; i++) {
    const x = startX + i * (cardW + gap);
    const y = h * 0.22 + Math.sin(p * Math.PI * 2 + i) * 12;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.strokeStyle = i === 1 ? '#60A5FA' : 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(x, y, cardW, cardH, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.fillRect(x + 14, y + 16, cardW - 28, cardH * 0.45);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 11px monospace';
    ctx.fillText(['TEXTBOOKS', 'ELECTRONICS', 'CAMPUS'][i], x + 14, y + cardH * 0.74);
  }
}

function drawSentimentScene(ctx, w, h, p) {
  const labels = ['POSITIVE', 'CONFIDENCE', 'JOY', 'CALM'];
  const values = [0.84, 0.92, 0.76, 0.64];
  const startX = w * 0.12;
  const barMaxW = w * 0.72;
  const startY = h * 0.22;

  ctx.fillStyle = '#EAEAEA';
  ctx.font = '600 11px monospace';
  ctx.fillText('NLP EMOTION CLASSIFIER // STREAM', startX, startY - 18);

  labels.forEach((label, idx) => {
    const y = startY + idx * 54;
    const progressFill = Math.min(Math.max(p * 1.25 - idx * 0.08, 0.15), 1);
    const barW = barMaxW * values[idx] * progressFill;

    ctx.fillStyle = 'rgba(255, 255, 255, 0.07)';
    ctx.fillRect(startX, y + 14, barMaxW, 12);

    ctx.fillStyle = idx === 1 ? '#60A5FA' : '#FFFFFF';
    ctx.fillRect(startX, y + 14, barW, 12);

    ctx.fillStyle = '#B0B0B0';
    ctx.font = '600 11px monospace';
    ctx.fillText(label, startX, y + 6);
    ctx.fillText(`${Math.round(values[idx] * progressFill * 100)}%`, startX + barMaxW - 36, y + 6);
  });
}

function drawVehicleScene(ctx, w, h, p) {
  const boxW = w * 0.32;
  const boxH = h * 0.36;
  const bx = w * 0.14 + p * (w * 0.22);
  const by = h * 0.32;

  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 4]);
  ctx.strokeRect(bx, by, boxW, boxH);
  ctx.setLineDash([]);

  ctx.fillStyle = '#60A5FA';
  ctx.fillRect(bx, by - 22, 148, 22);
  ctx.fillStyle = '#111111';
  ctx.font = '700 11px monospace';
  ctx.fillText(`VEHICLE_04 • ${Math.round(94 + p * 5)}%`, bx + 8, by - 7);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '600 12px monospace';
  ctx.fillText('ASSIGNMENT: ZONE-B2', w * 0.62, h * 0.48);
}

function drawDustbinScene(ctx, w, h, p) {
  const cx = w * 0.5;
  const cy = h * 0.56;
  const binW = w * 0.24;
  const binH = h * 0.42;

  for (let i = 1; i <= 3; i++) {
    const r = 24 + i * 22 + ((p * 40) % 22);
    ctx.strokeStyle = `rgba(96, 165, 250, ${0.8 - i * 0.2})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy - binH * 0.62, r, Math.PI * 1.18, Math.PI * 1.82);
    ctx.stroke();
  }

  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2;
  ctx.strokeRect(cx - binW / 2, cy - binH / 2, binW, binH);

  const fillH = binH * (0.2 + p * 0.65);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.fillRect(cx - binW / 2 + 4, cy + binH / 2 - fillH, binW - 8, fillH - 4);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '600 12px monospace';
  ctx.fillText(`FILL: ${Math.round(20 + p * 65)}%`, cx - 34, cy);
}
