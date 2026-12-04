import React from 'react';
import {AbsoluteFill, Audio, Composition, Sequence, registerRoot, staticFile, useCurrentFrame} from 'remotion';
import {TEMAS, Fondo, Camara, Grano, SelloCerteza, iv} from './base';
import * as P from './piezas';
import * as E from './escenas';
import {PLAN} from './plan';
import tiempos from './tiempos.json';

const PIEZAS: Record<string, React.FC<any>> = {...(P as any), ...(E as any)};
type Parrafo = {cap: string; texto: string; inicio: number; dur: number; frases: {t: string; a: number; b: number}[]};
type Corte = {de: number; hasta: number; cap: number; pieza: string; p: any; n: number};

const cortes: Corte[] = [];
const orden: Record<number, number> = {};
for (const par of tiempos as Parrafo[]) {
  const cap = parseInt(par.cap, 10);
  const k = (orden[cap] = (orden[cap] ?? -1) + 1);
  const planos = PLAN[`${cap}.${k}`];
  if (!planos) throw new Error(`sin plan ${cap}.${k}`);
  planos.forEach(([frase, pieza, p]) => {
    if (!par.frases[frase]) throw new Error(`frase ${frase} no existe en ${cap}.${k}`);
    if (!PIEZAS[pieza]) throw new Error(`pieza ${pieza}`);
    const de = Math.round((par.inicio + (frase === 0 ? 0 : par.frases[frase].a)) * 30);
    cortes.push({de, hasta: 0, cap, pieza, p: p ?? {}, n: cortes.length});
  });
}
const ult = (tiempos as Parrafo[])[tiempos.length - 1];
export const TOTAL = Math.round((ult.inicio + ult.dur) * 30) + 30;
cortes.forEach((c, i) => (c.hasta = cortes[i + 1]?.de ?? TOTAL));

// cada capitulo entra y corta a su manera
const Entrada: React.FC<{cap: number; n: number; children: React.ReactNode}> = ({cap, n, children}) => {
  const f = useCurrentFrame();
  const v = iv(f, 0, 7);
  const lado = n % 2 ? 1 : -1;
  const estilos: React.CSSProperties[] = [
    {opacity: v},
    {clipPath: `circle(${v * 120}% at ${n % 2 ? 30 : 70}% 55%)`},
    {clipPath: `inset(0 ${(1 - v) * 100}% 0 0)`},
    {transform: `translateX(${(1 - v) * (1 - v) * lado * 1920}px)`},
    {opacity: f < 2 ? 0 : 1, transform: `scale(${1.1 - 0.1 * v})`},
    {clipPath: `polygon(0 0, ${v * 220}% 0, ${v * 220 - 100}% 100%, 0 100%)`},
    {transform: `translateY(${(1 - v) * (1 - v) * 1080}px)`},
    {opacity: v, filter: `blur(${(1 - v) * 22}px)`},
    {clipPath: `inset(${(1 - v) * 50}% 0)`},
  ];
  return <AbsoluteFill style={estilos[cap]}>{children}</AbsoluteFill>;
};

const Barra: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 0, bottom: 0, height: 8, width: (1920 * f) / TOTAL, background: '#e3b341', opacity: 0.85}} />;
};

const Video: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    {cortes.map((c, i) => {
      const t = TEMAS[c.cap];
      const Pieza = PIEZAS[c.pieza];
      const dur = c.hasta - c.de;
      const previo = i > 0 ? 8 : 0;
      return (
        <Sequence key={i} from={c.de} durationInFrames={dur + (i < cortes.length - 1 ? previo : 0)} premountFor={30}>
          <Entrada cap={c.cap} n={c.n}>
            <Fondo t={t} cap={c.cap} />
            <Camara n={c.n} dur={dur} fuerza={c.pieza === 'Imagen' ? 0 : 0.7}>
              <Pieza t={t} cap={c.cap} dur={dur} n={c.n} p={c.p} />
            </Camara>
            {c.p.s && <SelloCerteza texto={c.p.s} t={t} />}
          </Entrada>
        </Sequence>
      );
    })}
    <Grano />
    <Barra />
    {process.env.REMOTION_CON_AUDIO ? <Audio src={staticFile('audio/voz.m4a')} /> : null}
  </AbsoluteFill>
);

registerRoot(() => <Composition id="Autopsia" component={Video} durationInFrames={TOTAL} fps={30} width={1920} height={1080} />);
