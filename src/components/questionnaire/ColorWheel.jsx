import { useEffect, useRef, useState } from 'react';

export function hexToRgb(hex) {
  const clean = (hex || '').replace('#', '');
  if (!/^[0-9A-Fa-f]{6}$/.test(clean)) return { r: 59, g: 91, b: 219 };
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

export function rgbToHex(r, g, b) {
  const toHex = (n) =>
    Math.max(0, Math.min(255, Math.round(n)))
      .toString(16)
      .padStart(2, '0')
      .toUpperCase();
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export function hsvToRgb(h, s, v) {
  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;
  let r1 = 0;
  let g1 = 0;
  let b1 = 0;

  if (h >= 0 && h < 60) {
    r1 = c;
    g1 = x;
  } else if (h >= 60 && h < 120) {
    r1 = x;
    g1 = c;
  } else if (h >= 120 && h < 180) {
    g1 = c;
    b1 = x;
  } else if (h >= 180 && h < 240) {
    g1 = x;
    b1 = c;
  } else if (h >= 240 && h < 300) {
    r1 = x;
    b1 = c;
  } else {
    r1 = c;
    b1 = x;
  }

  return {
    r: Math.round((r1 + m) * 255),
    g: Math.round((g1 + m) * 255),
    b: Math.round((b1 + m) * 255),
  };
}

export function rgbToHsv(r, g, b) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;

  let h = 0;
  if (d !== 0) {
    if (max === rn) h = ((gn - bn) / d) % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h = Math.round(h * 60);
    if (h < 0) h += 360;
  }

  const s = max === 0 ? 0 : d / max;
  const v = max;
  return { h, s, v };
}

export function hexToHsv(hex) {
  const { r, g, b } = hexToRgb(hex);
  return rgbToHsv(r, g, b);
}

export function hsvToHex(h, s, v) {
  const { r, g, b } = hsvToRgb(h, s, v);
  return rgbToHex(r, g, b);
}

export function getReadableTextColor(hex) {
  const { r, g, b } = hexToRgb(hex);
  // Relative luminance formula
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62 ? '#1C1E21' : '#FFFFFF';
}

export default function ColorWheel({ hex, onChange }) {
  const canvasRef = useRef(null);
  const wheelSize = 188;
  const [hsv, setHsv] = useState(() => hexToHsv(hex));
  const isDraggingWheel = useRef(false);

  // Sync internal HSV when external hex prop changes (e.g., switching Primary/Secondary slot or clicking a preset)
  useEffect(() => {
    if (/^#[0-9A-Fa-f]{6}$/.test(hex || '')) {
      const currentHex = hsvToHex(hsv.h, hsv.s, hsv.v);
      if (currentHex.toLowerCase() !== hex.toLowerCase()) {
        setHsv(hexToHsv(hex));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hex]);

  // Draw the HSV colour wheel once onto the canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const radius = wheelSize / 2;
    const imageData = ctx.createImageData(wheelSize, wheelSize);
    const data = imageData.data;

    for (let y = 0; y < wheelSize; y += 1) {
      for (let x = 0; x < wheelSize; x += 1) {
        const dx = x - radius;
        const dy = y - radius;
        const dist = Math.hypot(dx, dy);
        const idx = (y * wheelSize + x) * 4;

        if (dist <= radius) {
          const sat = Math.min(dist / radius, 1);
          const angle = Math.atan2(dy, dx);
          const hue = ((angle * 180) / Math.PI + 360) % 360;
          const { r, g, b } = hsvToRgb(hue, sat, 1);
          // Smooth 1px anti-aliased edge
          const alpha = dist > radius - 1.2 ? Math.max(0, (radius - dist) / 1.2) : 1;
          data[idx] = r;
          data[idx + 1] = g;
          data[idx + 2] = b;
          data[idx + 3] = Math.round(alpha * 255);
        } else {
          data[idx + 3] = 0;
        }
      }
    }

    ctx.putImageData(imageData, 0, 0);
  }, []);

  const updateFromWheelPointer = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const radius = rect.width / 2;
    const dx = clientX - (rect.left + radius);
    const dy = clientY - (rect.top + radius);
    const dist = Math.min(Math.hypot(dx, dy), radius);
    const nextS = dist / radius;
    const angle = Math.atan2(dy, dx);
    const nextH = ((angle * 180) / Math.PI + 360) % 360;
    const nextV = hsv.v < 0.08 ? 0.85 : hsv.v;
    const nextHsv = { h: nextH, s: nextS, v: nextV };
    setHsv(nextHsv);
    onChange(hsvToHex(nextH, nextS, nextV));
  };

  const handlePointerDown = (e) => {
    isDraggingWheel.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromWheelPointer(e.clientX, e.clientY);
  };

  const handlePointerMove = (e) => {
    if (!isDraggingWheel.current) return;
    updateFromWheelPointer(e.clientX, e.clientY);
  };

  const handlePointerUp = (e) => {
    if (isDraggingWheel.current) {
      isDraggingWheel.current = false;
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture already released
      }
    }
  };

  const handleBrightnessChange = (e) => {
    const nextV = parseFloat(e.target.value);
    const nextHsv = { ...hsv, v: nextV };
    setHsv(nextHsv);
    onChange(hsvToHex(nextHsv.h, nextHsv.s, nextV));
  };

  const handleSaturationChange = (e) => {
    const nextS = parseFloat(e.target.value);
    const nextHsv = { ...hsv, s: nextS };
    setHsv(nextHsv);
    onChange(hsvToHex(nextHsv.h, nextS, nextHsv.v));
  };

  // Marker position on the wheel
  const radius = wheelSize / 2;
  const rad = (hsv.h * Math.PI) / 180;
  const markerX = radius + Math.cos(rad) * hsv.s * (radius - 6);
  const markerY = radius + Math.sin(rad) * hsv.s * (radius - 6);
  const fullBrightnessColor = hsvToHex(hsv.h, hsv.s, 1);
  const activeColor = hsvToHex(hsv.h, hsv.s, hsv.v);

  return (
    <div className="flex flex-col items-center">
      <div className="relative select-none" style={{ width: wheelSize, height: wheelSize }}>
        <canvas
          ref={canvasRef}
          width={wheelSize}
          height={wheelSize}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          aria-label="Interactive colour wheel"
          className="cursor-crosshair rounded-full touch-none shadow-inner"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_1px_4px_rgba(0,0,0,0.45)]"
          style={{
            left: markerX,
            top: markerY,
            backgroundColor: activeColor,
          }}
        />
      </div>

      {/* Brightness & Saturation Sliders */}
      <div className="mt-4 w-full space-y-3">
        <div>
          <div className="mb-1 flex items-center justify-between text-[11px] font-medium text-[#6E747E]">
            <span>Brightness</span>
            <span>{Math.round(hsv.v * 100)}%</span>
          </div>
          <input
            type="range"
            min="0.05"
            max="1"
            step="0.01"
            value={hsv.v}
            onChange={handleBrightnessChange}
            aria-label="Colour brightness"
            className="h-2.5 w-full cursor-pointer appearance-none rounded-md border border-[#E2E4E9]"
            style={{
              background: `linear-gradient(to right, #000000, ${fullBrightnessColor})`,
            }}
          />
        </div>

        <div>
          <div className="mb-1 flex items-center justify-between text-[11px] font-medium text-[#6E747E]">
            <span>Saturation</span>
            <span>{Math.round(hsv.s * 100)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={hsv.s}
            onChange={handleSaturationChange}
            aria-label="Colour saturation"
            className="h-2.5 w-full cursor-pointer appearance-none rounded-md border border-[#E2E4E9]"
            style={{
              background: `linear-gradient(to right, ${hsvToHex(
                hsv.h,
                0,
                hsv.v
              )}, ${hsvToHex(hsv.h, 1, hsv.v)})`,
            }}
          />
        </div>
      </div>
    </div>
  );
}

