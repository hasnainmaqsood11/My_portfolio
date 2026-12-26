"use client";
import { useEffect, useRef } from "react";
import { reducedMotion } from "@/lib/motion";

const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
// Folded ribbons of blue and violet light that bend slightly toward the pointer.
const FRAG = `precision mediump float;
uniform vec2 r;uniform float t;uniform vec2 m;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float f(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
void main(){
  vec2 u=gl_FragCoord.xy/r;vec2 p=(gl_FragCoord.xy-.5*r)/r.y;
  p+=(m-.5)*vec2(.16,.1)*exp(-3.*length(u-m));
  float w=f(p*1.5+vec2(t*.05,-t*.035));
  float v=f(p*vec2(1.1,2.1)+w*1.7+vec2(-t*.04,t*.02));
  float band=smoothstep(.24,0.,abs(p.y*.62-p.x*.34+.02+(v-.5)*.95));
  float edge=smoothstep(.05,0.,abs(p.y*.62-p.x*.34+.02+(v-.5)*.95));
  float side=smoothstep(.12,.85,u.x)*smoothstep(0.,.3,u.y)*smoothstep(1.25,.55,u.y);
  vec3 blue=vec3(.12,.36,1.),vio=vec3(.46,.24,1.),ice=vec3(.55,.74,1.);
  vec3 c=vec3(.018,.028,.075)+mix(blue,vio,smoothstep(.3,.72,w+u.y*.25))*band*(.34+.5*w)*side;
  c+=ice*edge*.2*side*w;
  c+=blue*.07*smoothstep(.9,0.,length(u-vec2(.78,.6)));
  c+=(h(gl_FragCoord.xy+t)-.5)*.012;
  gl_FragColor=vec4(c,1.);
}`;

/**
 * Live light behind the hero, in plain WebGL (no library). Desktop only.
 * Without a real GPU, or with reduced motion, the CSS glow underneath stays instead.
 */
export default function HeroLight() {
  const ref = useRef(null);

  useEffect(() => {
    if (reducedMotion() || !matchMedia("(min-width: 901px)").matches) return;
    const canvas = ref.current;
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, powerPreference: "low-power", failIfMajorPerformanceCaveat: true });
    if (!gl) return;
    // Some browsers hand out a software renderer anyway, which would only burn the CPU.
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    if (info && /swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))) return;

    const compile = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(program, s); };
    const program = gl.createProgram();
    compile(gl.VERTEX_SHADER, VERT);
    compile(gl.FRAGMENT_SHADER, FRAG);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const at = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    const [uR, uT, uM] = ["r", "t", "m"].map((n) => gl.getUniformLocation(program, n));

    let scale = 0.5, frame = 0, visible = true, last = 0, slow = 0, count = 0, clock = 12;
    const mouse = { x: 0.7, y: 0.6, tx: 0.7, ty: 0.6 };
    const size = () => {
      canvas.width = Math.max(2, Math.round(canvas.clientWidth * scale));
      canvas.height = Math.max(2, Math.round(canvas.clientHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const draw = (now) => {
      const dt = last ? now - last : 16;
      last = now;
      // Drop the resolution, then stop on the current picture, if the device can't keep up.
      if (dt < 200 && ++count > 12) slow += dt > 26 ? 1 : -0.5;
      slow = Math.max(0, slow);
      if (slow > 30) { slow = 0; if (scale > 0.3) { scale = 0.28; size(); } else { visible = false; return; } }
      clock += Math.min(dt, 50) / 1000;
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform1f(uT, clock);
      gl.uniform2f(uM, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      frame = requestAnimationFrame(draw);
    };
    const run = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !document.hidden) frame = requestAnimationFrame(draw);
    };
    const move = (e) => { mouse.tx = e.clientX / innerWidth; mouse.ty = 1 - e.clientY / canvas.clientHeight; };
    const lost = (e) => { e.preventDefault(); cancelAnimationFrame(frame); canvas.classList.remove("on"); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });

    size();
    canvas.classList.add("on");
    io.observe(canvas);
    addEventListener("resize", size);
    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("visibilitychange", run);
    canvas.addEventListener("webglcontextlost", lost);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      removeEventListener("resize", size);
      removeEventListener("pointermove", move);
      document.removeEventListener("visibilitychange", run);
      canvas.removeEventListener("webglcontextlost", lost);
    };
  }, []);

  return <canvas ref={ref} className="hero-light" aria-hidden="true" />;
}
