import { useEffect, useRef } from 'react';

interface Courtroom3DCanvasProps {
  className?: string;
  showScales?: boolean;
}

export default function Courtroom3DCanvas({ className = '', showScales = true }: Courtroom3DCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    // Mouse tracking for 3D parallax
    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetMouseX = width / 2;
    let targetMouseY = height / 2;

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetMouseX = e.clientX - rect.left;
      targetMouseY = e.clientY - rect.top;
    };
    window.addEventListener('mousemove', onMouseMove);

    // 3D Particles / Knowledge Nodes
    const particleCount = 45;
    const particles = Array.from({ length: particleCount }, () => ({
      x: (Math.random() - 0.5) * width * 1.5,
      y: (Math.random() - 0.5) * height * 1.5,
      z: Math.random() * 800 + 200,
      vx: (Math.random() - 0.5) * 0.4,
      vy: -0.2 - Math.random() * 0.4,
      size: Math.random() * 2.5 + 1,
      color: Math.random() > 0.4 ? 'rgba(212, 175, 55, ' : 'rgba(56, 189, 248, ',
    }));

    let angle = 0;

    const render = () => {
      // Smooth mouse interpolation
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      const offsetX = (mouseX - width / 2) * 0.08;
      const offsetY = (mouseY - height / 2) * 0.08;

      ctx.clearRect(0, 0, width, height);

      // ── 1. CINEMATIC COURTROOM PERSPECTIVE GRID & PILLARS ──
      const vanishingX = width / 2 + offsetX * 0.5;
      const vanishingY = height * 0.38 + offsetY * 0.5;

      // Soft ambient spotlight from top
      const spotGrad = ctx.createRadialGradient(
        vanishingX, vanishingY - 80, 20,
        vanishingX, vanishingY + 150, Math.max(width, height) * 0.7
      );
      spotGrad.addColorStop(0, 'rgba(212, 175, 55, 0.08)');
      spotGrad.addColorStop(0.3, 'rgba(14, 165, 233, 0.04)');
      spotGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = spotGrad;
      ctx.fillRect(0, 0, width, height);

      // Courtroom Floor Perspective Grid Lines (Judge dais floor)
      ctx.lineWidth = 1;
      const floorLines = 14;
      for (let i = 0; i <= floorLines; i++) {
        const floorX = (width / floorLines) * i;
        ctx.beginPath();
        ctx.moveTo(floorX, height);
        ctx.lineTo(vanishingX, vanishingY);
        const alpha = Math.sin((i / floorLines) * Math.PI) * 0.07;
        ctx.strokeStyle = `rgba(212, 175, 55, ${alpha})`;
        ctx.stroke();
      }

      // Horizontal Floor Traverses
      const traverses = [0.92, 0.82, 0.72, 0.62, 0.54, 0.46, 0.40];
      traverses.forEach((pos, idx) => {
        const y = height * pos + offsetY * (1 - pos);
        const xSpread = (width * 0.8) * (pos - 0.3);
        ctx.beginPath();
        ctx.moveTo(vanishingX - xSpread, y);
        ctx.lineTo(vanishingX + xSpread, y);
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.03 + (1 - idx * 0.12) * 0.04})`;
        ctx.stroke();
      });

      // Classical Courtroom Columns (Left & Right Perspective)
      const columnTiers = [
        { xRatio: 0.12, widthTop: 18, widthBottom: 32, alpha: 0.08 },
        { xRatio: 0.22, widthTop: 14, widthBottom: 24, alpha: 0.06 },
        { xRatio: 0.30, widthTop: 10, widthBottom: 18, alpha: 0.04 },
      ];

      columnTiers.forEach((col) => {
        // Left Column
        const lxTop = vanishingX - (width * (1 - col.xRatio) * 0.45);
        const lxBottom = (width * col.xRatio) + offsetX * 0.2;
        ctx.fillStyle = `rgba(212, 175, 55, ${col.alpha})`;
        ctx.beginPath();
        ctx.moveTo(lxTop - col.widthTop / 2, vanishingY - 40);
        ctx.lineTo(lxTop + col.widthTop / 2, vanishingY - 40);
        ctx.lineTo(lxBottom + col.widthBottom / 2, height);
        ctx.lineTo(lxBottom - col.widthBottom / 2, height);
        ctx.closePath();
        ctx.fill();

        // Right Column
        const rxTop = vanishingX + (width * (1 - col.xRatio) * 0.45);
        const rxBottom = width - (width * col.xRatio) + offsetX * 0.2;
        ctx.beginPath();
        ctx.moveTo(rxTop - col.widthTop / 2, vanishingY - 40);
        ctx.lineTo(rxTop + col.widthTop / 2, vanishingY - 40);
        ctx.lineTo(rxBottom + col.widthBottom / 2, height);
        ctx.lineTo(rxBottom - col.widthBottom / 2, height);
        ctx.closePath();
        ctx.fill();
      });

      // ── 2. FLOATING 3D PARTICLES / LEGAL KNOWLEDGE NODES ──
      particles.forEach((p) => {
        p.y += p.vy;
        p.x += p.vx;
        if (p.y < -height * 0.8) p.y = height * 0.8;
        if (p.x < -width * 0.8) p.x = width * 0.8;
        if (p.x > width * 0.8) p.x = -width * 0.8;

        const fov = 400;
        const scale = fov / (fov + p.z);
        const px = width / 2 + (p.x + offsetX * 2) * scale;
        const py = height * 0.45 + (p.y + offsetY * 2) * scale;

        if (px >= 0 && px <= width && py >= 0 && py <= height) {
          const alpha = (1 - p.z / 1000) * 0.5;
          ctx.beginPath();
          ctx.arc(px, py, p.size * scale, 0, Math.PI * 2);
          ctx.fillStyle = p.color + alpha + ')';
          ctx.shadowBlur = 10;
          ctx.shadowColor = 'rgba(212, 175, 55, 0.4)';
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      // ── 3. HOLOGRAPHIC 3D SCALES OF JUSTICE AT VANISHING CENTER ──
      if (showScales) {
        angle += 0.015;
        const cx = vanishingX;
        const cy = vanishingY - 10;
        const balanceTilt = Math.sin(angle * 0.8) * 6; // gentle rocking balance in degrees
        const tiltRad = (balanceTilt * Math.PI) / 180;

        // Central Pillar / Pedestal of Justice
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 65);
        ctx.lineTo(cx, cy + 50);
        ctx.stroke();

        // Pedestal Base Ring
        ctx.beginPath();
        ctx.ellipse(cx, cy + 50, 28, 8, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.3)';
        ctx.stroke();

        // Finial Jewel at Top
        ctx.beginPath();
        ctx.arc(cx, cy - 68, 4, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 235, 150, 0.9)';
        ctx.shadowColor = 'rgba(212, 175, 55, 0.8)';
        ctx.shadowBlur = 15;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Balance Beam (pivots gently)
        const beamHalfLen = 54;
        const bLeftX = cx - Math.cos(tiltRad) * beamHalfLen;
        const bLeftY = cy - 45 - Math.sin(tiltRad) * beamHalfLen;
        const bRightX = cx + Math.cos(tiltRad) * beamHalfLen;
        const bRightY = cy - 45 + Math.sin(tiltRad) * beamHalfLen;

        ctx.strokeStyle = 'rgba(255, 215, 100, 0.7)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(bLeftX, bLeftY);
        ctx.lineTo(bRightX, bRightY);
        ctx.stroke();

        // Left Pan Strings & Pan
        const panDrop = 34;
        const panW = 20;
        const lpY = bLeftY + panDrop;
        ctx.lineWidth = 1;
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.4)';
        ctx.beginPath();
        ctx.moveTo(bLeftX, bLeftY);
        ctx.lineTo(bLeftX - panW, lpY);
        ctx.moveTo(bLeftX, bLeftY);
        ctx.lineTo(bLeftX + panW, lpY);
        ctx.stroke();

        // Left Pan Dish
        ctx.beginPath();
        ctx.ellipse(bLeftX, lpY, panW, 6, 0, 0, Math.PI);
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.7)';
        ctx.fillStyle = 'rgba(212, 175, 55, 0.15)';
        ctx.fill();
        ctx.stroke();

        // Right Pan Strings & Pan
        const rpY = bRightY + panDrop;
        ctx.beginPath();
        ctx.moveTo(bRightX, bRightY);
        ctx.lineTo(bRightX - panW, rpY);
        ctx.moveTo(bRightX, bRightY);
        ctx.lineTo(bRightX + panW, rpY);
        ctx.stroke();

        // Right Pan Dish
        ctx.beginPath();
        ctx.ellipse(bRightX, rpY, panW, 6, 0, 0, Math.PI);
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.7)';
        ctx.fillStyle = 'rgba(212, 175, 55, 0.15)';
        ctx.fill();
        ctx.stroke();

        // Digital AI Intelligence Ring rotating around Scales
        ctx.save();
        ctx.translate(cx, cy - 10);
        ctx.scale(1, 0.35); // perspective squash
        ctx.rotate(angle * 0.7);
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(0, 0, 80, 0, Math.PI * 2);
        ctx.setLineDash([8, 12]);
        ctx.stroke();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [showScales]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
    />
  );
}
