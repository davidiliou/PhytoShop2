import { useEffect, useRef } from "react";

export function ThermalCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    let frame = 0;
    let tick = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      context.clearRect(0, 0, width, height);

      const points: Array<[number, number]> = [];
      for (let x = 0; x <= width; x += 3) {
        const cool = x / Math.max(width, 1);
        const wave = Math.sin((x + tick) / 16) * 5 + Math.sin((x + tick) / 6) * 2;
        const y = height * (0.78 - cool * 0.46) + wave * (1 - cool * 0.7);
        points.push([x, y]);
      }

      context.beginPath();
      points.forEach(([x, y], index) => {
        if (index === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      });
      context.strokeStyle = "#d7ccff";
      context.lineWidth = 1.6;
      context.stroke();

      context.lineTo(width, height);
      context.lineTo(0, height);
      context.closePath();
      const gradient = context.createLinearGradient(0, 0, width, 0);
      gradient.addColorStop(0, "rgba(255, 122, 74, 0.42)");
      gradient.addColorStop(0.55, "rgba(150, 110, 255, 0.28)");
      gradient.addColorStop(1, "rgba(80, 220, 255, 0.38)");
      context.fillStyle = gradient;
      context.fill();

      if (!reduced) {
        tick += 1.6;
        frame = requestAnimationFrame(draw);
      }
    };

    resize();
    draw();
    const observer = new ResizeObserver(() => {
      resize();
      if (reduced) draw();
    });
    observer.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="thermal-canvas" aria-hidden="true" />;
}
