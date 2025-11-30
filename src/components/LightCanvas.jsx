// src/components/LightCanvas.jsx
"use client";

import { useEffect, useRef } from "react";

/**
 * LightCanvas.jsx
 * Cursor-reactive cinematic light band + auto sweep + grain.
 *
 * Usage:
 *  <LightCanvas speed={0.12} intensity={0.32} followStrength={0.12} />
 *
 * Notes:
 *  - The component will early-return if `prefers-reduced-motion` is set.
 *  - Canvas is absolutely positioned via the class applied where you put this component.
 */

export default function LightCanvas({
  speed = 0.12, // automatic sweep speed
  intensity = 0.28, // overall brightness of the bands
  followStrength = 0.12, // how strongly the cursor band follows mouse
  disableOnMobileWidth = 700 // disable interactive canvas under this width for perf
}) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const glRef = useRef(null);
  const programRef = useRef(null);

  // smoothed mouse positions in normalized coords (0..1)
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const targetMouseRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    // Do not run canvas-heavy stuff if user prefers reduced motion
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    // Optionally disable on narrow mobile devices
    if (window.innerWidth < disableOnMobileWidth) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    // get WebGL context
    const gl = canvas.getContext("webgl", { antialias: true, premultipliedAlpha: false });
    if (!gl) return;
    glRef.current = gl;

    // Vertex shader (pass-through)
    const vsSource = `
      attribute vec2 a_position;
      varying vec2 v_uv;
      void main() {
        v_uv = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    // Fragment shader: 2 bands (auto + mouse), grain, vignette, with mouse uniform
    // --- Fragment shader ---
    const fsSource = `
      precision mediump float;
      varying vec2 v_uv;
      uniform float u_time;
      uniform vec2 u_resolution;
      uniform float u_speed;
      uniform float u_intensity;

      // random / noise function
      float rand(vec2 co){
        return fract(sin(dot(co.xy, vec2(12.9898,78.233))) * 43758.5453);
      }

      // 2D noise
      float noise(vec2 p){
        vec2 ip = floor(p);
        vec2 u = fract(p);
        u = u*u*(3.0-2.0*u);
        float res = mix(
          mix(rand(ip), rand(ip+vec2(1.0,0.0)), u.x),
          mix(rand(ip+vec2(0.0,1.0)), rand(ip+vec2(1.0,1.0)), u.x),
          u.y);
        return res;
      }

      void main(){
        vec2 uv = v_uv;
        float aspect = u_resolution.x / u_resolution.y;
        
        // --- 1. Dynamic Movement ---
        // A slow, waving motion for the center of the light
        float t = u_time * u_speed;
        float wave = sin(uv.x * 2.0 + t) * 0.2 + sin(uv.x * 5.0 - t * 1.5) * 0.1;
        float center_y = 0.5 + wave;

        // --- 2. The Light Streak ---
        // Calculate distance from the wavy center
        float dist = abs(uv.y - center_y);
        // Create a smooth glow that falls off quickly
        float glow = exp(-pow(dist * 3.0, 2.0));
        
        // --- 3. Noise/Grain ---
        // Add subtle grain for that "film" look
        float grain = noise(uv * u_resolution.xy * 0.5 + t * 2.0);
        grain = (grain - 0.5) * 0.1;

        // --- 4. Color Composition ---
        // Dark background base
        vec3 bg_color = vec3(0.05, 0.05, 0.05); 
        // The color of the light streak (silver/white)
        vec3 light_color = vec3(0.9, 0.95, 1.0);
        
        // Mix them based on the glow factor
        vec3 final_color = mix(bg_color, light_color, glow * u_intensity);
        
        // Add grain
        final_color += grain;

        // Output
        gl_FragColor = vec4(final_color, 1.0);
      }
    `;

    // compile helpers
    function compileShader(type, source) {
      const s = gl.createShader(type);
      gl.shaderSource(s, source);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.warn("Shader compile error:", gl.getShaderInfoLog(s));
        gl.deleteShader(s);
        return null;
      }
      return s;
    }

    const vs = compileShader(gl.VERTEX_SHADER, vsSource);
    const fs = compileShader(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn("Program link error:", gl.getProgramInfoLog(program));
      return;
    }

    programRef.current = program;
    gl.useProgram(program);

    // full screen quad
    const quadBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([
        -1, -1,
         1, -1,
        -1,  1,
        -1,  1,
         1, -1,
         1,  1,
      ]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    // uniforms
    const uTime = gl.getUniformLocation(program, "u_time");
    const uRes = gl.getUniformLocation(program, "u_resolution");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uSpeed = gl.getUniformLocation(program, "u_speed");
    const uIntensity = gl.getUniformLocation(program, "u_intensity");
    const uFollow = gl.getUniformLocation(program, "u_followStrength");

    // Resize management (cap DPR for perf)
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.floor(canvas.clientWidth * dpr);
      const h = Math.floor(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uRes, canvas.width, canvas.height);
    }
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    // mouse handling: update targetMouseRef normalized (0..1)
    function onMove(e) {
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      targetMouseRef.current.x = Math.min(Math.max(x, 0), 1);
      targetMouseRef.current.y = Math.min(Math.max(y, 0), 1);
    }
    // be nice on touch devices too (first touch)
    function onTouch(e) {
      if (!e.touches || e.touches.length === 0) return;
      const t = e.touches[0];
      onMove(t);
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });

    // animation loop
    let last = performance.now();
    function lerp(a, b, t) { return a + (b - a) * t; }

    function render(now) {
      const dt = Math.min((now - last) / 1000, 0.04);
      last = now;

      // smooth mouse on JS side
      mouseRef.current.x = lerp(mouseRef.current.x, targetMouseRef.current.x, Math.min(1, followStrength * 8 * dt));
      mouseRef.current.y = lerp(mouseRef.current.y, targetMouseRef.current.y, Math.min(1, followStrength * 8 * dt));

      // increment time
      const time = (now / 1000);

      // set uniforms
      gl.uniform1f(uTime, time);
      gl.uniform1f(uSpeed, speed);
      gl.uniform1f(uIntensity, intensity);
      gl.uniform1f(uFollow, followStrength);
      gl.uniform2f(uMouse, mouseRef.current.x, mouseRef.current.y);

      // draw
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      rafRef.current = requestAnimationFrame(render);
    }

    rafRef.current = requestAnimationFrame(render);

    // cleanup
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      resizeObserver.disconnect();
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onTouch);
      try {
        gl.deleteProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      } catch (e) {}
    };
  }, [speed, intensity, followStrength, disableOnMobileWidth]);

  // absolutely positioned canvas that covers parent container
  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none -z-10"
      aria-hidden="true"
      style={{ width: "100%", height: "100%", display: "block" }}
    />
  );
}
