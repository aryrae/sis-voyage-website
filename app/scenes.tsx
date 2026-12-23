"use client";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "./content";
import { PHOTOS } from "./photo";

/** Opening scenes. `y` is the part of the picture kept in frame (0 = top, 1 = bottom). */
const SCENES = [
  { id: "memorial", src: "/burkina/hero-wide.jpg", phone: "/burkina/hero-phone.jpg", y: 0.5, en: "Sankara", fr: "Sankara" },
  { id: "concert", src: "/burkina/concert.jpg", y: 0.12, en: "Live music", fr: "Musique live" },
  { id: "cathedrale", src: "/burkina/cathedrale.jpg", y: 0.45, en: "The cathedral", fr: "La cathédrale" },
  { id: "fespaco", src: "/burkina/fespaco.jpg", y: 0.35, en: "FESPACO", fr: "FESPACO" },
] as const;
const HOLD = 6500, TURN = 1900;

const VERT = "attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
/** The next picture arrives tile by tile: each tile is painted in the wall's three colours, then opens. */
const FRAG = `precision mediump float;varying vec2 v;uniform sampler2D a,b;uniform vec2 res,sa,sb;uniform float ya,yb,za,zb,t,tile;
vec3 cover(sampler2D s,vec2 size,float y,float zoom){float r=res.x/res.y,q=size.x/size.y;vec2 k=r>q?vec2(1.,q/r):vec2(r/q,1.);k/=zoom;vec2 f=vec2(.5,1.-y);return texture2D(s,v*k+(1.-k)*f).rgb;}
void main(){vec3 A=cover(a,sa,ya,za);if(t<=0.){gl_FragColor=vec4(A,1.);return;}
vec2 g=v*res/tile;vec2 c=floor(g),f=fract(g)*2.-1.;float kind=mod(c.x+c.y,2.);
float d=kind<.5?(abs(f.x)+abs(f.y))*.5:max(abs(f.x)*.5+(f.y+1.)*.25,0.);
vec2 n=c*tile/res;float late=(n.x*.75+n.y*.25)*.62;float k=clamp((t-late)/.38,0.,1.);float e=k*1.5;
vec3 paint=kind<.5?vec3(.725,.184,.082):vec3(1.);if(mod(c.x*3.+c.y*5.,7.)<1.)paint=vec3(.051,.047,.043);
vec3 o=A;if(d<e)o=paint;if(d<e-.42)o=cover(b,sb,yb,zb);gl_FragColor=vec4(o,1.);}`;

export function Scenes({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [moves, setMoves] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const box = useRef<HTMLElement>(null);
  const show = useRef<(i: number) => void>(() => {});
  const run = useRef(false);
  const visible = useRef(true);

  useEffect(() => { run.current = playing; if (playing) show.current(-1); }, [playing]);

  useEffect(() => {
    const el = canvas.current!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = calm ? null : el.getContext("webgl", { antialias: false, alpha: true });
    show.current = (i) => { if (i >= 0) setAt(i); };
    if (!gl) return;
    const phone = matchMedia("(max-width: 640px)").matches;
    const make = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, make(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, make(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, "p"); gl.vertexAttribPointer(gl.getAttribLocation(prog, "p"), 2, gl.FLOAT, false, 0, 0);
    const U = Object.fromEntries(["a", "b", "res", "sa", "sb", "ya", "yb", "za", "zb", "t", "tile"].map((n) => [n, gl.getUniformLocation(prog, n)]));

    type Tex = { tex: WebGLTexture; w: number; h: number };
    const cache: (Promise<Tex> | undefined)[] = [];
    const ready: (Tex | undefined)[] = [];
    const load = (i: number) => (cache[i] ??= new Promise<Tex>((ok, no) => {
      const s = SCENES[i]; const img = new Image();
      img.onload = () => {
        const tex = gl.createTexture()!; gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
        for (const [k, val] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, val);
        ok((ready[i] = { tex, w: img.naturalWidth, h: img.naturalHeight }));
      };
      img.onerror = no; img.src = phone && "phone" in s ? s.phone : s.src;
    }));

    let from = 0, to = -1, want = -1, turnAt = 0, since = 0, zoom = 1, last = 0, raf = 0, dead = false;
    const draw = (now: number) => {
      raf = 0; if (dead) return;
      const dt = last ? Math.min(now - last, 250) : 0; last = now;
      const A = ready[from]; if (!A) return;
      const dpr = Math.min(devicePixelRatio, 1.5), w = Math.round(el.clientWidth * dpr), h = Math.round(el.clientHeight * dpr);
      if (el.width !== w || el.height !== h) { el.width = w; el.height = h; gl.viewport(0, 0, w, h); }
      if (run.current || to >= 0) { zoom += dt * 0.0000065; since += dt; }
      const B = to >= 0 ? ready[to] : undefined; const t = B ? (turnAt += dt) / TURN : 0;
      gl.uniform1i(U.a, 0); gl.uniform1i(U.b, 1);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, A.tex);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, (B ?? A).tex);
      gl.uniform2f(U.res, w, h); gl.uniform1f(U.tile, Math.max(w / 14, 56 * dpr));
      gl.uniform2f(U.sa, A.w, A.h); gl.uniform1f(U.ya, SCENES[from].y); gl.uniform1f(U.za, zoom);
      gl.uniform2f(U.sb, (B ?? A).w, (B ?? A).h); gl.uniform1f(U.yb, SCENES[to >= 0 ? to : from].y); gl.uniform1f(U.zb, 1);
      gl.uniform1f(U.t, Math.min(t, 1)); gl.drawArrays(gl.TRIANGLES, 0, 3); el.style.opacity = "1";
      if (t >= 1) { from = to; to = -1; turnAt = 0; since = 0; zoom = 1; if (want >= 0) { const i = want; want = -1; go(i); } }
      if (to < 0 && run.current && since > HOLD) go((from + 1) % SCENES.length);
      if (visible.current && (run.current || to >= 0)) wake();
    };
    const wake = () => { if (!raf && !dead) raf = requestAnimationFrame(draw); };
    const go = (i: number) => {
      if (to >= 0) { want = i; return; } if (i === from) return; since = 0;
      load(i).then(() => { if (dead || to >= 0 || i === from) return; to = i; turnAt = 0; last = 0; setAt(i); load((i + 1) % SCENES.length).catch(() => {}); wake(); }).catch(() => {});
    };
    show.current = (i) => { if (i < 0) { last = 0; wake(); } else go(i); };
    const see = new IntersectionObserver(([x]) => { visible.current = x.isIntersecting; last = 0; if (x.isIntersecting) wake(); });
    see.observe(box.current!);
    const size = new ResizeObserver(wake); size.observe(el);
    load(0).then(() => { if (dead) return; wake(); setMoves(true); setPlaying(true); load(1).catch(() => {}); }).catch(() => {});
    const lost = (e: Event) => { e.preventDefault(); dead = true; el.style.opacity = "0"; show.current = (i) => { if (i >= 0) setAt(i); }; setPlaying(false); setMoves(false); };
    el.addEventListener("webglcontextlost", lost);
    return () => { dead = true; cancelAnimationFrame(raf); see.disconnect(); size.disconnect(); el.removeEventListener("webglcontextlost", lost); };
  }, []);

  const s = SCENES[at]; const p = PHOTOS[s.id];
  const fr = lang === "fr";
  return (
    <section className="hero" ref={box}>
      <picture>{"phone" in s && <source media="(max-width: 640px)" srcSet={s.phone} />}<img src={s.src} alt={p[lang]} className="hero-media" style={{ objectPosition: `50% ${s.y * 100}%` }} fetchPriority="high" /></picture>
      <canvas ref={canvas} className="hero-media hero-canvas" aria-hidden="true" />
      <div className="hero-shade" />
      <div className="wrap hero-text">
        {children}
        <div className="scenes" role="group" aria-label={fr ? "Choisir une scène" : "Choose a scene"}>
          {SCENES.map((x, i) => <button key={x.id} type="button" aria-pressed={i === at} onClick={() => { setPlaying(false); show.current(i); }}>{x[lang]}</button>)}
          {moves && <button type="button" className="scene-play" onClick={() => setPlaying(!playing)}>{playing ? "Pause" : fr ? "Lecture" : "Play"}</button>}
        </div>
        <p className="mt-3 text-sm">{p[lang]}. Photo{fr ? "\u00a0: " : ": "}<a className="underline" href={`https://commons.wikimedia.org/wiki/File:${p.page}`} target="_blank" rel="noreferrer">{p.author}</a>, <a className="underline" href={p.url} target="_blank" rel="noreferrer">{p.license}</a>, {fr ? "recadrée" : "cropped"}</p>
      </div>
    </section>
  );
}
