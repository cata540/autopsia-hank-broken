// Base comun del video de Patino: temas por capitulo, fondos y utilidades.
import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {loadFont as osw} from '@remotion/google-fonts/Oswald';
import {loadFont as play} from '@remotion/google-fonts/PlayfairDisplay';
import {loadFont as inter} from '@remotion/google-fonts/Inter';
import {loadFont as courier} from '@remotion/google-fonts/CourierPrime';

export const T = osw('normal', {weights: ['500', '700'], subsets: ['latin']}).fontFamily;
export const S = play('normal', {weights: ['700', '900'], subsets: ['latin']}).fontFamily;
export const X = inter('normal', {weights: ['500', '800'], subsets: ['latin']}).fontFamily;
export const M = courier('normal', {weights: ['400', '700'], subsets: ['latin']}).fontFamily;

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const iv = (f: number, a: number, b: number, de = 0, hasta = 1) => interpolate(f, [a, Math.max(a + 1, b)], [de, hasta], cl);
export const sp = (f: number, d = 0, k = 110) => spring({frame: f - d, fps: 30, config: {damping: 18, stiffness: k}});

export type Tema = {fondo: string; fondo2: string; tinta: string; acento: string; alerta: string; filtro: string};
// 0 arranque, 1 tierra, 2 plano azul verdoso, 3 oceano, 4 rojo y negro, 5 cartel, 6 art deco claro, 7 museo, 8 dictamen
export const TEMAS: Tema[] = [
  {fondo: '#07090f', fondo2: '#1b2236', tinta: '#f3ead3', acento: '#e3b341', alerta: '#c8361f', filtro: 'sepia(.35) contrast(1.1) brightness(.85)'},
  {fondo: '#1a1007', fondo2: '#4a2f14', tinta: '#f6e6c6', acento: '#f0a53a', alerta: '#d4552b', filtro: 'sepia(.7) contrast(1.08)'},
  {fondo: '#04161a', fondo2: '#0d3d45', tinta: '#e4f4ef', acento: '#5fd0b4', alerta: '#ef8354', filtro: 'grayscale(1) contrast(1.15) brightness(.95)'},
  {fondo: '#050d1f', fondo2: '#10285a', tinta: '#eaf0ff', acento: '#ffcb47', alerta: '#ff6b57', filtro: 'grayscale(.6) sepia(.25) contrast(1.1)'},
  {fondo: '#050505', fondo2: '#220303', tinta: '#f4f1ea', acento: '#e0231c', alerta: '#e0231c', filtro: 'grayscale(1) contrast(1.35) brightness(.8)'},
  {fondo: '#8e2f17', fondo2: '#5b170c', tinta: '#fdf0d0', acento: '#ffc233', alerta: '#14100c', filtro: 'sepia(.5) saturate(1.2) contrast(1.15)'},
  {fondo: '#efe6d0', fondo2: '#dccda6', tinta: '#14213d', acento: '#a8781a', alerta: '#9c2a1d', filtro: 'sepia(.25) contrast(1.05)'},
  {fondo: '#d9d4ca', fondo2: '#b9b2a4', tinta: '#1d1c1a', acento: '#7a4b22', alerta: '#8e2418', filtro: 'sepia(.15) contrast(1.05)'},
  {fondo: '#050403', fondo2: '#251c08', tinta: '#f5ecd6', acento: '#e6b94a', alerta: '#d13a24', filtro: 'sepia(.4) contrast(1.15) brightness(.8)'},
];

export type Props = {t: Tema; cap: number; dur: number; n: number; p: any};

export const Grano: React.FC<{o?: number}> = ({o = 0.07}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{opacity: o, mixBlendMode: 'overlay', pointerEvents: 'none'}}>
      <svg width="1920" height="1080">
        <filter id="g">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed={f % 12} />
        </filter>
        <rect width="1920" height="1080" filter="url(#g)" />
      </svg>
    </AbsoluteFill>
  );
};

export const Fondo: React.FC<{t: Tema; cap: number}> = ({t, cap}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at ${50 + 18 * Math.sin(f / 90)}% ${40 + 10 * Math.cos(f / 70)}%, ${t.fondo2}, ${t.fondo} 72%)`}}>
      <svg width="1920" height="1080" style={{opacity: 0.16}}>
        {cap === 2 && Array.from({length: 40}, (_, i) => <path key={i} d={i < 22 ? `M${i * 90 + ((f / 3) % 90)} 0V1080` : `M0 ${(i - 22) * 90 + ((f / 4) % 90)}H1920`} stroke={t.acento} strokeWidth="1" />)}
        {(cap === 6 || cap === 7) && Array.from({length: 12}, (_, i) => <path key={i} d={`M960 1180 L${-200 + i * 210 + 30 * Math.sin(f / 60)} -80`} stroke={t.acento} strokeWidth="3" />)}
        {(cap === 1 || cap === 8) && Array.from({length: 9}, (_, i) => <path key={i} d={`M-50 ${250 + i * 110} Q 480 ${160 + i * 110 + 40 * Math.sin(f / 50 + i)} 960 ${260 + i * 110} T 1970 ${230 + i * 110}`} stroke={t.acento} strokeWidth="2" fill="none" />)}
        {(cap === 4 || cap === 5) && Array.from({length: 14}, (_, i) => <path key={i} d={`M${i * 190 - 400 + ((f * 1.2) % 190)} 1080 l 500 -1080`} stroke={t.tinta} strokeWidth="2" />)}
        {(cap === 0 || cap === 3) && Array.from({length: 70}, (_, i) => <circle key={i} cx={(i * 331 + f * (0.4 + (i % 5) * 0.15)) % 1920} cy={(i * 197) % 1080} r={1 + (i % 3)} fill={t.tinta} />)}
      </svg>
    </AbsoluteFill>
  );
};

// camara: ningun plano queda quieto
export const Camara: React.FC<{n: number; dur: number; fuerza?: number; children: React.ReactNode}> = ({n, dur, fuerza = 1, children}) => {
  const f = useCurrentFrame();
  const x = iv(f, 0, dur);
  const m = n % 4;
  const s = m === 0 ? 1 + 0.07 * x * fuerza : m === 1 ? 1.07 - 0.06 * x * fuerza : 1.045;
  const tx = m === 2 ? (x - 0.5) * 46 * fuerza : m === 3 ? (0.5 - x) * 46 * fuerza : 0;
  return <AbsoluteFill style={{transform: `translate(${tx}px, ${Math.sin(f / 40) * 5}px) scale(${s})`}}>{children}</AbsoluteFill>;
};

export const Foto: React.FC<{src: string; filtro: string; dur: number; modo: number; pos?: string}> = ({src, filtro, dur, modo, pos}) => {
  const f = useCurrentFrame();
  const x = iv(f, 0, dur);
  const m = modo % 4;
  const s = m === 0 ? 1.04 + 0.14 * x : m === 1 ? 1.2 - 0.14 * x : 1.14;
  const tx = m === 2 ? -55 + 110 * x : m === 3 ? 55 - 110 * x : 0;
  return <Img src={staticFile(`fotos/${src}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos ?? '50% 35%', filter: filtro, transform: `translateX(${tx}px) scale(${s})`}} />;
};

// letra que cabe: encoge segun la longitud
export const talla = (s: string, max: number, ancho: number, k = 0.52) => Math.min(max, Math.floor(ancho / (Math.max(1, s.length) * k)));

export const SelloCerteza: React.FC<{texto: string; t: Tema}> = ({texto}) => {
  const f = useCurrentFrame();
  const v = sp(f, 12, 200);
  const color = texto === 'DOCUMENTADO' ? '#1f7a4d' : texto === 'SIN PROBAR' ? '#a02b1b' : '#9a6a10';
  return (
    <div style={{position: 'absolute', right: 52, top: 176, zIndex: 5, border: `7px double ${color}`, color, background: 'rgba(247,240,224,.94)', fontFamily: T, fontWeight: 700, fontSize: 46, padding: '4px 26px', letterSpacing: 4, transform: `rotate(-5deg) scale(${2 - v})`, opacity: v}}>{texto}</div>
  );
};

export const Rotulo: React.FC<{texto: string; t: Tema}> = ({texto, t}) => {
  const f = useCurrentFrame();
  const v = sp(f, 6);
  return (
    <div style={{position: 'absolute', left: 96, bottom: 74, transform: `translateX(${(v - 1) * 900}px)`, background: 'rgba(8,8,8,.82)', borderLeft: `10px solid ${t.acento}`, color: '#f6f1e4', fontFamily: X, fontWeight: 500, fontSize: 34, padding: '12px 36px'}}>{texto}</div>
  );
};
