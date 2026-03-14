<template>
  <div class="login-energy-scene" aria-hidden="true">
    <canvas ref="canvas" class="login-energy-scene__canvas"></canvas>

    <div class="login-energy-scene__glow login-energy-scene__glow--left"></div>
    <div class="login-energy-scene__glow login-energy-scene__glow--right"></div>

    <div class="login-energy-scene__sun"></div>
    <div class="login-energy-scene__orbit login-energy-scene__orbit--a"></div>
    <div class="login-energy-scene__orbit login-energy-scene__orbit--b"></div>

    <div ref="station" class="login-energy-scene__station">
      <span class="power-link power-link--a"></span>
      <span class="power-link power-link--b"></span>
      <span class="power-link power-link--c"></span>
      <span class="power-link power-link--d"></span>

      <div class="panel-strip">
        <span class="hover-node hover-node--panel" data-hoverable="panel">
          <span class="solar-panel"></span>
        </span>
        <span class="hover-node hover-node--panel" data-hoverable="panel">
          <span class="solar-panel"></span>
        </span>
        <span class="hover-node hover-node--panel" data-hoverable="panel">
          <span class="solar-panel"></span>
        </span>
        <span class="hover-node hover-node--panel" data-hoverable="panel">
          <span class="solar-panel"></span>
        </span>
      </div>

      <span class="hover-node hover-node--inverter" data-hoverable="inverter">
        <span class="inverter-unit"></span>
      </span>

      <span class="hover-node hover-node--storage" data-hoverable="storage">
        <span class="storage-unit"></span>
      </span>

      <span class="hover-node hover-node--hub" data-hoverable="hub">
        <span class="energy-hub"></span>
      </span>

      <span class="hover-node hover-node--tower" data-hoverable="tower">
        <span class="transmission-tower"></span>
      </span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LoginParticleField',
  data() {
    return {
      ctx: null,
      rafId: 0,
      resizeRafId: 0,
      width: 0,
      height: 0,
      dpr: 1,
      time: 0,
      particles: [],
      meshPoints: [],
      routes: [],
      hoverTargets: []
    };
  },
  mounted() {
    this.initScene();
    this.$nextTick(() => {
      this.cacheHoverTargets();
      this.bindPointerEvents();
      this.resetPointerState();
    });
    window.addEventListener('resize', this.handleResize, { passive: true });
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.handleResize);
    this.unbindPointerEvents();
    window.cancelAnimationFrame(this.rafId);
    window.cancelAnimationFrame(this.resizeRafId);
  },
  methods: {
    initScene() {
      const canvas = this.$refs.canvas;
      if (!canvas) return;

      this.ctx = canvas.getContext('2d');
      this.resizeCanvas();
      this.buildScene();
      this.animate();
    },

    bindPointerEvents() {
      if (!this.$el) return;
      this.$el.addEventListener('mousemove', this.handlePointerMove, { passive: true });
      this.$el.addEventListener('mouseleave', this.handlePointerLeave);
    },

    unbindPointerEvents() {
      if (!this.$el) return;
      this.$el.removeEventListener('mousemove', this.handlePointerMove);
      this.$el.removeEventListener('mouseleave', this.handlePointerLeave);
    },

    cacheHoverTargets() {
      this.hoverTargets = Array.from(this.$el.querySelectorAll('[data-hoverable]'));
    },

    handleResize() {
      window.cancelAnimationFrame(this.resizeRafId);
      this.resizeRafId = window.requestAnimationFrame(() => {
        this.resizeCanvas();
        this.buildScene();
        this.cacheHoverTargets();
        this.resetPointerState();
      });
    },

    resizeCanvas() {
      const canvas = this.$refs.canvas;
      if (!canvas || !this.ctx) return;

      const rect = this.$el.getBoundingClientRect();
      this.width = Math.max(320, rect.width || 320);
      this.height = Math.max(220, rect.height || 220);
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = this.width * this.dpr;
      canvas.height = this.height * this.dpr;
      canvas.style.width = `${this.width}px`;
      canvas.style.height = `${this.height}px`;

      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    },

    buildScene() {
      const particleCount = Math.max(42, Math.min(72, Math.round((this.width * this.height) / 9200)));
      const meshCount = 16;

      this.particles = Array.from({ length: particleCount }).map(() => ({
        x: Math.random() * this.width,
        y: Math.random() * this.height * 0.82,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.14,
        r: 0.8 + Math.random() * 1.8,
        alpha: 0.16 + Math.random() * 0.42,
        phase: Math.random() * Math.PI * 2
      }));

      this.meshPoints = Array.from({ length: meshCount }).map((_, index) => {
        const row = index < 8 ? 0 : 1;
        const col = index % 8;
        return {
          ox: this.width * (0.08 + col * 0.11) + (Math.random() - 0.5) * 20,
          oy: this.height * (row === 0 ? 0.20 : 0.42) + (Math.random() - 0.5) * 24,
          ax: 10 + Math.random() * 12,
          ay: 6 + Math.random() * 8,
          phase: Math.random() * Math.PI * 2
        };
      });

      const p1 = { x: this.width * 0.17, y: this.height * 0.73 };
      const p2 = { x: this.width * 0.35, y: this.height * 0.73 };
      const p3 = { x: this.width * 0.53, y: this.height * 0.73 };
      const p4 = { x: this.width * 0.71, y: this.height * 0.73 };
      const hub = { x: this.width * 0.58, y: this.height * 0.52 };
      const storage = { x: this.width * 0.69, y: this.height * 0.60 };
      const tower = { x: this.width * 0.89, y: this.height * 0.45 };
      const grid = { x: this.width * 0.985, y: this.height * 0.34 };

      this.routes = [
        { from: p1, to: hub, speed: 0.20, size: 2.2, alpha: 0.18 },
        { from: p2, to: hub, speed: 0.24, size: 2.3, alpha: 0.20 },
        { from: p3, to: hub, speed: 0.18, size: 2.2, alpha: 0.18 },
        { from: p4, to: storage, speed: 0.16, size: 2.2, alpha: 0.18 },
        { from: hub, to: storage, speed: 0.32, size: 2.8, alpha: 0.30 },
        { from: hub, to: tower, speed: 0.36, size: 3.1, alpha: 0.42 },
        { from: tower, to: grid, speed: 0.24, size: 2.6, alpha: 0.28 }
      ];
    },

    handlePointerMove(event) {
      const rect = this.$el.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const nx = x / rect.width;
      const ny = y / rect.height;

      this.$el.style.setProperty('--pointer-x', `${(nx * 100).toFixed(2)}%`);
      this.$el.style.setProperty('--pointer-y', `${(ny * 100).toFixed(2)}%`);

      if (this.$refs.station) {
        const tx = (nx - 0.5) * 16;
        const ty = (ny - 0.5) * 8;
        this.$refs.station.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      }

      this.hoverTargets.forEach((el) => {
        const r = el.getBoundingClientRect();
        const cx = r.left - rect.left + r.width / 2;
        const cy = r.top - rect.top + r.height / 2;
        const dx = x - cx;
        const dy = y - cy;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const radius = Math.max(r.width, r.height) * 2 + 90;
        const intensity = Math.max(0, 1 - distance / radius);

        const type = el.dataset.hoverable;
        let maxScale = 0.12;
        let maxLift = 10;
        let glow = 22;

        if (type === 'hub') {
          maxScale = 0.34;
          maxLift = 14;
          glow = 34;
        } else if (type === 'tower') {
          maxScale = 0.10;
          maxLift = 8;
          glow = 18;
        } else if (type === 'panel') {
          maxScale = 0.10;
          maxLift = 9;
          glow = 20;
        }

        el.style.setProperty('--hover-scale', (1 + intensity * maxScale).toFixed(3));
        el.style.setProperty('--hover-lift', `${(-intensity * maxLift).toFixed(2)}px`);
        el.style.setProperty('--hover-glow', `${(intensity * glow).toFixed(2)}px`);
        el.style.opacity = `${0.86 + intensity * 0.14}`;
      });
    },

    handlePointerLeave() {
      this.resetPointerState();
    },

    resetPointerState() {
      this.$el.style.setProperty('--pointer-x', '77%');
      this.$el.style.setProperty('--pointer-y', '22%');

      if (this.$refs.station) {
        this.$refs.station.style.transform = 'translate3d(0, 0, 0)';
      }

      this.hoverTargets.forEach((el) => {
        el.style.setProperty('--hover-scale', '1');
        el.style.setProperty('--hover-lift', '0px');
        el.style.setProperty('--hover-glow', '0px');
        el.style.opacity = '1';
      });
    },

    animate() {
      this.rafId = window.requestAnimationFrame(this.animate);

      if (!this.ctx) return;

      this.time += 0.012;
      const ctx = this.ctx;

      ctx.clearRect(0, 0, this.width, this.height);
      this.drawNebula(ctx);
      this.drawSolarBeam(ctx);
      this.drawMesh(ctx);
      this.drawParticles(ctx);
      this.drawRoutes(ctx);
      this.drawScanner(ctx);
    },

    drawNebula(ctx) {
      const g1 = ctx.createRadialGradient(
        this.width * 0.18,
        this.height * 0.18,
        0,
        this.width * 0.18,
        this.height * 0.18,
        this.width * 0.34
      );
      g1.addColorStop(0, 'rgba(70, 208, 255, 0.12)');
      g1.addColorStop(1, 'rgba(70, 208, 255, 0)');

      const g2 = ctx.createRadialGradient(
        this.width * 0.84,
        this.height * 0.16,
        0,
        this.width * 0.84,
        this.height * 0.16,
        this.width * 0.30
      );
      g2.addColorStop(0, 'rgba(31, 102, 255, 0.14)');
      g2.addColorStop(1, 'rgba(31, 102, 255, 0)');

      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, this.width, this.height);

      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, this.width, this.height);
    },

    drawSolarBeam(ctx) {
      const sx = this.width * 0.77;
      const sy = this.height * 0.23;

      ctx.beginPath();
      ctx.moveTo(sx - 10, sy + 12);
      ctx.lineTo(this.width * 0.35, this.height * 0.49);
      ctx.lineTo(this.width * 0.58, this.height * 0.70);
      ctx.lineTo(sx + 34, sy + 12);
      ctx.closePath();
      ctx.fillStyle = 'rgba(116, 255, 214, 0.055)';
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(sx - 4, sy + 16);
      ctx.lineTo(this.width * 0.43, this.height * 0.54);
      ctx.lineTo(this.width * 0.55, this.height * 0.64);
      ctx.lineTo(sx + 16, sy + 16);
      ctx.closePath();
      ctx.fillStyle = 'rgba(95, 229, 255, 0.045)';
      ctx.fill();
    },

    drawMesh(ctx) {
      const points = this.meshPoints.map((point) => ({
        x: point.ox + Math.sin(this.time + point.phase) * point.ax,
        y: point.oy + Math.cos(this.time * 1.1 + point.phase) * point.ay
      }));

      for (let i = 0; i < points.length; i += 1) {
        const a = points[i];

        for (let j = i + 1; j < points.length; j += 1) {
          const b = points[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance > 142) continue;

          const alpha = (1 - distance / 142) * 0.12;
          ctx.beginPath();
          ctx.lineWidth = 1;
          ctx.strokeStyle = `rgba(106, 214, 255, ${alpha})`;
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      points.forEach((point, index) => {
        const pulse = (Math.sin(this.time * 1.8 + index * 0.35) + 1) / 2;
        ctx.beginPath();
        ctx.fillStyle = `rgba(128, 238, 255, ${0.22 + pulse * 0.28})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(81, 209, 255, 0.42)';
        ctx.arc(point.x, point.y, 1.4 + pulse * 1.2, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.shadowBlur = 0;
    },

    drawParticles(ctx) {
      const maxY = this.height * 0.84;

      this.particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x <= 0 || particle.x >= this.width) particle.vx *= -1;
        if (particle.y <= 0 || particle.y >= maxY) particle.vy *= -1;

        const pulse = (Math.sin(this.time * 2 + particle.phase + index * 0.08) + 1) / 2;
        const radius = particle.r + pulse * 0.55;
        const alpha = particle.alpha * (0.55 + pulse * 0.45);

        ctx.beginPath();
        ctx.fillStyle = `rgba(138, 236, 255, ${alpha})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(71, 200, 255, 0.35)';
        ctx.arc(particle.x, particle.y, radius, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.shadowBlur = 0;
    },

    drawRoutes(ctx) {
      this.routes.forEach((route, index) => {
        const dx = route.to.x - route.from.x;
        const dy = route.to.y - route.from.y;

        ctx.beginPath();
        ctx.lineWidth = index >= 4 ? 1.6 : 1.2;
        ctx.strokeStyle = `rgba(74, 214, 255, ${route.alpha})`;
        ctx.moveTo(route.from.x, route.from.y);
        ctx.lineTo(route.to.x, route.to.y);
        ctx.stroke();

        const progress = (this.time * route.speed + index * 0.13) % 1;
        const x = route.from.x + dx * progress;
        const y = route.from.y + dy * progress;

        ctx.beginPath();
        ctx.fillStyle = 'rgba(152, 255, 220, 0.95)';
        ctx.shadowBlur = 16;
        ctx.shadowColor = 'rgba(86, 241, 206, 0.7)';
        ctx.arc(x, y, route.size, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.fillStyle = 'rgba(120, 245, 255, 0.16)';
        ctx.arc(x, y, route.size + 5.5, 0, Math.PI * 2);
        ctx.fill();

        [route.from, route.to].forEach((point) => {
          ctx.beginPath();
          ctx.fillStyle = 'rgba(108, 236, 255, 0.42)';
          ctx.arc(point.x, point.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        });
      });

      ctx.shadowBlur = 0;
    },

    drawScanner(ctx) {
      const cx = this.width * 0.77;
      const cy = this.height * 0.23;
      const base = Math.min(this.width, this.height) * 0.09;

      for (let i = 0; i < 3; i += 1) {
        const progress = (this.time * 0.18 + i * 0.28) % 1;
        const radius = base + progress * 58;
        const opacity = (1 - progress) * 0.16;

        ctx.beginPath();
        ctx.lineWidth = 1;
        ctx.strokeStyle = `rgba(109, 234, 255, ${opacity})`;
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      const angle = -Math.PI / 2 + ((this.time * 0.72) % 1) * Math.PI * 1.35;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, base + 76, angle - 0.14, angle + 0.14);
      ctx.closePath();
      ctx.fillStyle = 'rgba(110, 235, 255, 0.07)';
      ctx.fill();

      ctx.beginPath();
      ctx.fillStyle = 'rgba(175, 255, 226, 0.9)';
      ctx.arc(cx, cy, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
};
</script>

<style scoped>
.login-energy-scene {
  --pointer-x: 77%;
  --pointer-y: 22%;
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: 14px;
  background:
    radial-gradient(circle at 18% 18%, rgba(46, 181, 255, 0.12), transparent 28%),
    radial-gradient(circle at 78% 18%, rgba(25, 96, 255, 0.14), transparent 25%),
    linear-gradient(180deg, rgba(2, 24, 54, 0.96), rgba(1, 14, 34, 0.98));
}

.login-energy-scene::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(circle at var(--pointer-x) var(--pointer-y), rgba(120, 244, 255, 0.16), transparent 18%),
    radial-gradient(circle at var(--pointer-x) var(--pointer-y), rgba(110, 255, 214, 0.08), transparent 10%);
  mix-blend-mode: screen;
}

.login-energy-scene__canvas,
.login-energy-scene__glow,
.login-energy-scene__sun,
.login-energy-scene__orbit,
.login-energy-scene__station {
  position: absolute;
}

.login-energy-scene__canvas {
  inset: 0;
  width: 100%;
  height: 100%;
}

.login-energy-scene__glow {
  filter: blur(36px);
  opacity: 0.8;
  pointer-events: none;
}

.login-energy-scene__glow--left {
  left: -6%;
  bottom: 16%;
  width: 42%;
  height: 30%;
  background: radial-gradient(circle, rgba(53, 194, 255, 0.26), rgba(53, 194, 255, 0));
  animation: glow-float-left 9s ease-in-out infinite alternate;
}

.login-energy-scene__glow--right {
  right: -8%;
  top: 8%;
  width: 38%;
  height: 26%;
  background: radial-gradient(circle, rgba(20, 111, 255, 0.24), rgba(20, 111, 255, 0));
  animation: glow-float-right 11s ease-in-out infinite alternate;
}

.login-energy-scene__sun {
  top: 14%;
  right: 12%;
  width: 118px;
  height: 118px;
  border-radius: 50%;
  background:
    radial-gradient(circle, rgba(180, 255, 225, 0.92) 0, rgba(104, 245, 255, 0.34) 18%, rgba(104, 245, 255, 0.08) 42%, rgba(104, 245, 255, 0) 70%);
  opacity: 0.9;
}

.login-energy-scene__orbit {
  top: 10%;
  right: 8%;
  border: 1px solid rgba(100, 224, 255, 0.08);
  border-radius: 50%;
  pointer-events: none;
}

.login-energy-scene__orbit--a {
  width: 178px;
  height: 178px;
}

.login-energy-scene__orbit--b {
  top: 6%;
  right: 4%;
  width: 248px;
  height: 248px;
  opacity: 0.6;
}

.login-energy-scene__station {
  left: 4%;
  right: 4%;
  bottom: 28px;
  height: 58%;
  z-index: 2;
  pointer-events: none;
  transform-origin: center bottom;
  transition: transform 0.16s ease-out;
}

.panel-strip,
.power-link,
.hover-node {
  position: absolute;
}

.panel-strip {
  left: 3%;
  right: 15%;
  bottom: 8px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
  align-items: end;
}

.hover-node {
  --hover-scale: 1;
  --hover-lift: 0px;
  --hover-glow: 0px;
  transform-origin: center bottom;
  transform: translate3d(0, var(--hover-lift), 0) scale(var(--hover-scale));
  transition: transform 0.18s ease-out, opacity 0.18s ease-out, filter 0.18s ease-out;
  will-change: transform, filter;
  filter: drop-shadow(0 0 var(--hover-glow) rgba(102, 255, 221, 0.34));
}

.hover-node--panel {
  position: relative;
  width: 100%;
}

.hover-node--inverter {
  left: 45.5%;
  bottom: 68px;
  width: 58px;
  height: 96px;
}

.hover-node--storage {
  left: 60.5%;
  bottom: 68px;
  width: 78px;
  height: 112px;
}

.hover-node--hub {
  left: 56%;
  top: 33%;
  width: 26px;
  height: 26px;
}

.hover-node--tower {
  right: 3%;
  bottom: 68px;
  width: 82px;
  height: 172px;
}

.solar-panel,
.energy-hub,
.storage-unit,
.inverter-unit,
.transmission-tower {
  display: block;
  width: 100%;
  height: 100%;
}

.solar-panel {
  position: relative;
  height: 56px;
  border: 1px solid rgba(82, 212, 255, 0.3);
  border-radius: 8px;
  background:
    repeating-linear-gradient(
      90deg,
      rgba(92, 225, 255, 0.16) 0 10px,
      rgba(92, 225, 255, 0.03) 10px 20px
    ),
    linear-gradient(180deg, rgba(25, 123, 196, 0.38), rgba(4, 41, 93, 0.78));
  box-shadow:
    inset 0 0 16px rgba(72, 198, 255, 0.12),
    0 10px 26px rgba(0, 11, 28, 0.22);
  transform: skewX(-28deg);
  overflow: hidden;
}

.solar-panel::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, rgba(162, 255, 227, 0.22), transparent);
  transform: translateX(-130%);
  animation: panel-sheen 5.6s linear infinite;
}

.solar-panel::after {
  content: '';
  position: absolute;
  left: 16%;
  right: 16%;
  bottom: -18px;
  height: 16px;
  border-top: 1px solid rgba(87, 214, 255, 0.24);
}

.energy-hub {
  position: relative;
  border-radius: 50%;
  background:
    radial-gradient(circle, rgba(177, 255, 228, 0.98) 0, rgba(101, 245, 255, 0.36) 40%, rgba(101, 245, 255, 0) 70%);
  box-shadow: 0 0 22px rgba(96, 242, 255, 0.5);
}

.energy-hub::after {
  content: '';
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  border: 1px solid rgba(130, 255, 219, 0.28);
  animation: hub-ring 2.8s ease-out infinite;
}

.storage-unit {
  border: 1px solid rgba(91, 214, 255, 0.28);
  border-radius: 12px;
  background:
    linear-gradient(180deg, rgba(41, 132, 213, 0.34), rgba(4, 38, 84, 0.82));
  box-shadow:
    inset 0 0 18px rgba(85, 214, 255, 0.1),
    0 12px 24px rgba(0, 12, 30, 0.18);
}

.storage-unit::before {
  content: '';
  position: absolute;
  left: 12px;
  right: 12px;
  top: 16px;
  height: 3px;
  background: linear-gradient(90deg, transparent, rgba(160, 255, 228, 0.9), transparent);
  box-shadow:
    0 18px 0 rgba(92, 214, 255, 0.15),
    0 36px 0 rgba(92, 214, 255, 0.15);
}

.inverter-unit {
  border: 1px solid rgba(88, 208, 255, 0.24);
  border-radius: 12px;
  background:
    linear-gradient(180deg, rgba(30, 112, 190, 0.28), rgba(3, 33, 78, 0.78));
  box-shadow: inset 0 0 14px rgba(87, 214, 255, 0.06);
}

.inverter-unit::before {
  content: '';
  position: absolute;
  top: 12px;
  left: 50%;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  transform: translateX(-50%);
  background: rgba(152, 255, 220, 0.9);
  box-shadow: 0 0 16px rgba(116, 255, 218, 0.68);
}

.transmission-tower {
  position: relative;
  border: 1px solid rgba(101, 222, 255, 0.18);
  background: linear-gradient(180deg, rgba(64, 182, 243, 0.04), rgba(13, 69, 126, 0.12));
  clip-path: polygon(48% 0, 58% 0, 100% 100%, 0 100%, 42% 0);
}

.transmission-tower::before {
  content: '';
  position: absolute;
  left: -18px;
  right: -18px;
  top: 38px;
  height: 2px;
  background: linear-gradient(90deg, transparent, rgba(106, 226, 255, 0.6), transparent);
  box-shadow:
    0 34px 0 rgba(106, 226, 255, 0.36),
    0 68px 0 rgba(106, 226, 255, 0.26),
    0 102px 0 rgba(106, 226, 255, 0.16);
}

.transmission-tower::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 0;
  width: 1px;
  height: 100%;
  transform: translateX(-50%);
  background: linear-gradient(180deg, rgba(155, 244, 255, 0.5), rgba(80, 190, 245, 0.12));
}

.power-link {
  height: 1px;
  background: linear-gradient(90deg, rgba(94, 226, 255, 0), rgba(94, 226, 255, 0.8), rgba(94, 226, 255, 0));
  box-shadow: 0 0 12px rgba(72, 198, 255, 0.16);
}

.power-link--a {
  left: 14%;
  top: 55%;
  width: 42%;
  transform: rotate(-10deg);
}

.power-link--b {
  left: 32%;
  top: 48%;
  width: 25%;
  transform: rotate(-4deg);
}

.power-link--c {
  left: 56%;
  top: 43%;
  width: 18%;
  transform: rotate(17deg);
}

.power-link--d {
  left: 63%;
  top: 35%;
  width: 23%;
  transform: rotate(-12deg);
}

@keyframes glow-float-left {
  0% { transform: translate3d(0, 0, 0) scale(1); }
  100% { transform: translate3d(16px, -10px, 0) scale(1.06); }
}

@keyframes glow-float-right {
  0% { transform: translate3d(0, 0, 0) scale(1); }
  100% { transform: translate3d(-18px, 10px, 0) scale(1.08); }
}

@keyframes panel-sheen {
  0% { transform: translateX(-130%); }
  100% { transform: translateX(130%); }
}

@keyframes hub-ring {
  0% {
    transform: scale(0.9);
    opacity: 0.55;
  }
  100% {
    transform: scale(1.8);
    opacity: 0;
  }
}

@media (max-width: 768px) {
  .login-energy-scene__sun {
    width: 90px;
    height: 90px;
    right: 10%;
  }

  .login-energy-scene__orbit--a {
    width: 136px;
    height: 136px;
  }

  .login-energy-scene__orbit--b {
    width: 188px;
    height: 188px;
  }

  .login-energy-scene__station {
    left: 5%;
    right: 5%;
    bottom: 20px;
    height: 52%;
  }

  .panel-strip {
    right: 14%;
    gap: 10px;
  }

  .solar-panel {
    height: 36px;
  }

  .hover-node--storage {
    width: 54px;
    height: 82px;
    bottom: 44px;
  }

  .hover-node--inverter {
    width: 42px;
    height: 68px;
    bottom: 44px;
  }

  .hover-node--tower {
    width: 60px;
    height: 124px;
    bottom: 44px;
  }
}
</style>