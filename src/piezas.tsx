// Piezas generales: foto, texto, cifra, capitulo, documento, cita, linea de tiempo, barras, flujo, sospechosos.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Props, T, S, X, M, iv, sp, Foto, talla, Rotulo} from './base';

// p: {f: foto, estilo?: 'marco'|'polaroid'|'doble'|'retrato', f2?, texto?, r?: rotulo, pos?}
export const Imagen: React.FC<Props> = ({t, cap, dur, n, p}) => {
  const f = useCurrentFrame();
  const v = sp(f, 0);
  const estilo = p.estilo ?? (cap === 6 || cap === 7 ? 'marco' : 'plena');
  const grande = p.texto && (
    <div style={{position: 'absolute', left: 90, right: 90, bottom: p.r ? 190 : 100, color: '#fdf6e3', fontFamily: T, fontWeight: 700, fontSize: talla(p.texto, 130, 1740), textTransform: 'uppercase', textShadow: '0 6px 30px #000, 0 0 12px #000', transform: `translateY(${(1 - sp(f, 5)) * 60}px)`, opacity: sp(f, 5), lineHeight: 1.1}}>{p.texto}</div>
  );
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {estilo === 'plena' && (
        <>
          <Foto src={p.f} filtro={t.filtro} dur={dur} modo={n} pos={p.pos} />
          <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,.1) 45%, rgba(0,0,0,.72))', boxShadow: 'inset 0 0 220px 60px rgba(0,0,0,.65)'}} />
        </>
      )}
      {estilo === 'marco' && (
        <div style={{position: 'absolute', left: 270, top: 80, width: 1380, height: 830, background: '#fbf7ee', padding: 26, boxShadow: '0 40px 90px rgba(0,0,0,.45)', border: `10px solid ${t.acento}`, transform: `perspective(2200px) rotateY(${(n % 2 ? 1 : -1) * (5 - 4 * iv(f, 0, dur))}deg) translateY(${(1 - v) * 80}px)`}}>
          <div style={{width: '100%', height: '100%', overflow: 'hidden'}}><Foto src={p.f} filtro={t.filtro} dur={dur} modo={n} pos={p.pos} /></div>
        </div>
      )}
      {estilo === 'polaroid' && (
        <>
          <AbsoluteFill style={{opacity: 0.25, overflow: 'hidden'}}><Foto src={p.f} filtro={`${t.filtro} blur(14px)`} dur={dur} modo={n + 1} /></AbsoluteFill>
          <div style={{position: 'absolute', left: 360, top: 70, width: 1200, height: 860, background: '#f7f2e6', padding: '28px 28px 90px', boxShadow: '0 30px 80px rgba(0,0,0,.6)', transform: `translateY(${(1 - v) * -900}px) rotate(${(n % 2 ? 2.2 : -2.2) * v}deg)`}}>
            <div style={{width: '100%', height: '100%', overflow: 'hidden'}}><Foto src={p.f} filtro={t.filtro} dur={dur} modo={n} pos={p.pos} /></div>
          </div>
        </>
      )}
      {estilo === 'retrato' && (
        <>
          <div style={{position: 'absolute', left: 150, top: 90, width: 640, height: 880, overflow: 'hidden', background: '#e9dcbd', border: `8px solid ${t.acento}`, transform: `translateX(${(v - 1) * 900}px)`}}>
            <Img src={staticFile(`fotos/${p.f}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'contain', filter: t.filtro, transform: `scale(${1 + 0.1 * iv(f, 0, dur)})`}} />
          </div>
          <div style={{position: 'absolute', left: 880, right: 100, top: 300, color: t.tinta, fontFamily: S, fontWeight: 900, fontSize: 104, lineHeight: 1.1, opacity: sp(f, 8)}}>{p.nombre}</div>
          <div style={{position: 'absolute', left: 880, right: 100, top: 620, color: t.acento, fontFamily: T, fontSize: 56, opacity: sp(f, 18)}}>{p.sub}</div>
        </>
      )}
      {estilo === 'doble' &&
        [p.f, p.f2].map((s: string, i: number) => (
          <div key={s} style={{position: 'absolute', left: i ? 975 : 45, top: 110 + (i ? 40 : 0), width: 900, height: 780, overflow: 'hidden', border: `6px solid ${t.tinta}`, transform: `translateY(${(1 - sp(f, i * 9)) * (i ? 1000 : -1000)}px)`}}>
            <Foto src={s} filtro={t.filtro} dur={dur} modo={n + i} />
          </div>
        ))}
      {estilo !== 'retrato' && grande}
      {p.r && <Rotulo texto={p.r} t={t} />}
    </AbsoluteFill>
  );
};

// texto cinetico palabra a palabra. p: {a: linea, b?: linea de remate, f?: foto de fondo}
export const Texto: React.FC<Props> = ({t, cap, dur, n, p}) => {
  const f = useCurrentFrame();
  const lineas: string[] = [p.a, p.b].filter(Boolean);
  const claro = (cap === 6 || cap === 7) && !p.f;
  let k = 0;
  return (
    <AbsoluteFill>
      {p.f && (
        <AbsoluteFill style={{opacity: 0.32, overflow: 'hidden'}}>
          <Foto src={p.f} filtro={t.filtro} dur={dur} modo={n} />
        </AbsoluteFill>
      )}
      <AbsoluteFill style={{justifyContent: 'center', alignItems: n % 3 === 1 ? 'flex-start' : 'center', padding: '0 150px', gap: 28}}>
        {lineas.map((l, j) => (
          <div key={j} style={{display: 'flex', flexWrap: 'wrap', gap: '0 26px', justifyContent: n % 3 === 1 ? 'flex-start' : 'center', fontFamily: j === 0 && n % 2 ? S : T, fontWeight: j === 0 && n % 2 ? 900 : 700, fontSize: talla(l, j ? 150 : 120, 3000, 0.5), lineHeight: 1.16, color: j ? t.acento : t.tinta, textShadow: claro ? 'none' : '0 8px 30px rgba(0,0,0,.6)'}}>
            {l.split(' ').map((w, i) => {
              const d = 2 + k++ * 3;
              const v = sp(f, d, 160);
              return (
                <span key={i} style={{display: 'inline-block', opacity: v, transform: n % 2 ? `translateY(${(1 - v) * 70}px)` : `scale(${1.6 - 0.6 * v}) rotate(${(1 - v) * -6}deg)`}}>{w}</span>
              );
            })}
          </div>
        ))}
        <div style={{height: 12, width: 620 * sp(f, 16), background: t.alerta}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// p: {n: numero, pre?, suf?, pie, f?, plano?: no contar}
export const Cifra: React.FC<Props> = ({t, cap, dur, n, p}) => {
  const f = useCurrentFrame();
  const valor = p.plano ? p.n : Math.round(Number(p.n) * iv(f, 2, 28));
  const texto = `${p.pre ?? ''}${p.plano ? valor : Number(valor).toLocaleString('de-DE')}${p.suf ?? ''}`;
  const final = `${p.pre ?? ''}${p.plano ? p.n : Number(p.n).toLocaleString('de-DE')}${p.suf ?? ''}`;
  return (
    <AbsoluteFill>
      {p.f && <AbsoluteFill style={{opacity: 0.28, overflow: 'hidden'}}><Foto src={p.f} filtro={t.filtro} dur={dur} modo={n} /></AbsoluteFill>}
      <svg width="1920" height="1080" style={{position: 'absolute'}}>
        {[330, 420, 510].map((r, i) => <circle key={r} cx="960" cy="480" r={r} fill="none" stroke={t.acento} strokeWidth={i === 1 ? 6 : 2} strokeDasharray={`${40 + i * 30} 26`} opacity={0.35} transform={`rotate(${(i % 2 ? -1 : 1) * f * 0.35} 960 480)`} />)}
      </svg>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
        <div style={{fontFamily: T, fontWeight: 700, fontSize: talla(final, 330, 1650, 0.55), color: t.acento, transform: `scale(${0.85 + 0.15 * sp(f, 0)})`, textShadow: cap === 6 || cap === 7 ? 'none' : '0 12px 40px rgba(0,0,0,.6)'}}>{texto}</div>
        <div style={{fontFamily: X, fontWeight: 800, fontSize: talla(p.pie, 62, 1650, 0.55), color: t.tinta, opacity: sp(f, 12), textAlign: 'center', padding: '0 80px'}}>{p.pie}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Capitulo: React.FC<Props> = ({t, p}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      {[0, 1].map((i) => <div key={i} style={{position: 'absolute', left: 0, right: 0, top: i ? undefined : 0, bottom: i ? 0 : undefined, height: 250 * (1 - sp(f, 4)) + 110, background: i ? t.acento : t.alerta}} />)}
      <div style={{fontFamily: M, fontWeight: 700, fontSize: 52, color: t.acento, letterSpacing: 14, opacity: sp(f, 4)}}>PARTE {p.num}</div>
      <div style={{fontFamily: S, fontWeight: 900, fontSize: talla(p.titulo, 190, 1650, 0.56), color: t.tinta, transform: `translateY(${(1 - sp(f, 8)) * 90}px)`, opacity: sp(f, 8)}}>{p.titulo}</div>
    </AbsoluteFill>
  );
};

// documento mecanografiado. p: {cab, lineas: string[], marca?: indice resaltado, firma?}
export const Documento: React.FC<Props> = ({t, n, dur, p}) => {
  const f = useCurrentFrame();
  const v = sp(f, 0);
  let letras = Math.floor(iv(f, 6, Math.min(dur * 0.65, 90)) * p.lineas.join('').length);
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <div style={{width: 1320, minHeight: 800, background: 'linear-gradient(135deg,#f6eed8,#e5d6b0)', boxShadow: '0 40px 100px rgba(0,0,0,.55)', padding: '60px 90px', color: '#221b10', transform: `translateY(${(1 - v) * 900}px) rotate(${(n % 2 ? 1.4 : -1.4)}deg) scale(${0.96 + 0.06 * iv(f, 0, dur)})`}}>
        <div style={{fontFamily: S, fontWeight: 900, fontSize: talla(p.cab, 60, 1140, 0.58), borderBottom: '5px double #221b10', paddingBottom: 16, marginBottom: 36, textAlign: 'center'}}>{p.cab}</div>
        {p.lineas.map((l: string, i: number) => {
          const ver = l.slice(0, Math.max(0, letras));
          letras -= l.length;
          return (
            <div key={i} style={{fontFamily: M, fontWeight: 700, fontSize: 45, lineHeight: 1.55, marginBottom: 14}}>
              <span style={p.marca === i ? {background: `linear-gradient(90deg, rgba(255,196,0,.7) ${iv(f, 40, 70) * 100}%, transparent 0)`} : undefined}>{ver || ' '}</span>
            </div>
          );
        })}
        <div style={{position: 'absolute', left: 90, bottom: 18, fontFamily: X, fontSize: 24, opacity: 0.55}}>RECREACIÓN ORIENTATIVA</div>
        {p.firma && <div style={{position: 'absolute', right: 80, bottom: 46, width: 190, height: 190, borderRadius: 200, border: `8px solid ${t.alerta === '#14100c' ? '#7d1d10' : t.alerta}`, color: t.alerta === '#14100c' ? '#7d1d10' : t.alerta, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: T, fontSize: 34, transform: `rotate(-14deg) scale(${3 - 2 * sp(f, 45, 220)})`, opacity: iv(f, 45, 50)}}>{p.firma}</div>}
      </div>
    </AbsoluteFill>
  );
};

// p: {q: frase, quien, f?}
export const Cita: React.FC<Props> = ({t, n, dur, p}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{justifyContent: 'center', padding: '0 200px'}}>
      {p.f && <AbsoluteFill style={{opacity: 0.3, overflow: 'hidden'}}><Foto src={p.f} filtro={t.filtro} dur={dur} modo={n} /></AbsoluteFill>}
      <div style={{display: p.sin ? 'none' : 'block', position: 'absolute', left: 90, top: 40, fontFamily: S, fontSize: 520, color: t.acento, opacity: 0.35, transform: `translateY(${(1 - sp(f, 0)) * -120}px)`}}>“</div>
      <div style={{position: 'relative', fontFamily: S, fontWeight: 700, fontSize: talla(p.q, 124, 3200, 0.48), lineHeight: 1.22, color: t.tinta, clipPath: `inset(0 0 ${100 - iv(f, 3, 30) * 100}% 0)`}}>{p.q}</div>
      <div style={{position: 'relative', fontFamily: X, fontWeight: 800, fontSize: 48, color: t.acento, marginTop: 44, opacity: sp(f, 24)}}>— {p.quien}</div>
    </AbsoluteFill>
  );
};

// p: {hitos: [[año, texto]], activo: indice}
export const Tiempo: React.FC<Props> = ({t, dur, p}) => {
  const f = useCurrentFrame();
  const N = p.hitos.length;
  const paso = 1320 / Math.max(1, N - 1);
  const x = iv(f, 0, Math.min(40, dur * 0.7)) * p.activo * paso;
  return (
    <AbsoluteFill>
      <svg width="1920" height="1080" style={{fontFamily: T}}>
        <line x1="300" y1="540" x2="1620" y2="540" stroke={t.tinta} strokeWidth="6" opacity="0.35" />
        <line x1="300" y1="540" x2={300 + x} y2="540" stroke={t.acento} strokeWidth="14" />
        {p.hitos.map(([a, txt]: [string, string], i: number) => {
          const on = i === p.activo;
          const cx = 300 + i * paso;
          const v = sp(f, i * 5);
          return (
            <g key={i} opacity={v}>
              <circle cx={cx} cy="540" r={on ? 30 + 6 * Math.sin(f / 7) : 18} fill={i <= p.activo ? t.acento : t.fondo} stroke={t.tinta} strokeWidth="5" />
              <text x={cx} y={i % 2 ? 690 : 450} textAnchor="middle" fontSize={on ? 124 : 70} fontWeight="700" fill={on ? t.acento : t.tinta}>{a}</text>
              <text x={cx} y={i % 2 ? 750 : 350 - (on ? 40 : 0)} textAnchor="middle" fontSize="38" fill={t.tinta} fontFamily={X}>{txt}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

// p: {titulo, barras: [[etiqueta, valor, textoValor]], max}
export const Barras: React.FC<Props> = ({t, p}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{padding: '110px 170px'}}>
      <div style={{fontFamily: S, fontWeight: 900, fontSize: talla(p.titulo, 76, 1580, 0.55), color: t.tinta, marginBottom: 70}}>{p.titulo}</div>
      {p.barras.map(([et, val, tx]: [string, number, string], i: number) => {
        const v = sp(f, 10 + i * 14, 60);
        return (
          <div key={i} style={{marginBottom: 56}}>
            <div style={{fontFamily: X, fontWeight: 800, fontSize: 44, color: t.tinta, marginBottom: 10}}>{et}</div>
            <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
              <div style={{height: 96, width: (1200 * val * v) / p.max, background: i === p.barras.length - 1 ? t.alerta : t.acento, boxShadow: '0 10px 30px rgba(0,0,0,.35)'}} />
              <div style={{fontFamily: T, fontWeight: 700, fontSize: 82, color: t.tinta, opacity: v}}>{tx}</div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// cadena de nodos con monedas viajando. p: {titulo?, nodos: [[titulo, sub]], vuelta?: texto}
export const Flujo: React.FC<Props> = ({t, p}) => {
  const f = useCurrentFrame();
  const N = p.nodos.length;
  const ancho = N > 3 ? 360 : 440;
  const x = (i: number) => 80 + i * ((1760 - ancho) / (N - 1));
  return (
    <AbsoluteFill>
      {p.titulo && <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', fontFamily: S, fontWeight: 900, fontSize: 76, color: t.tinta}}>{p.titulo}</div>}
      <svg width="1920" height="1080" style={{position: 'absolute'}}>
        {p.nodos.slice(1).map((_: any, i: number) => {
          const a = x(i) + ancho, b = x(i + 1);
          return (
            <g key={i} opacity={iv(f, 12 + i * 12, 20 + i * 12)}>
              <line x1={a} y1="540" x2={b} y2="540" stroke={t.tinta} strokeWidth="8" strokeDasharray="18 14" strokeDashoffset={-f * 2} />
              {[0, 0.5].map((d) => <circle key={d} cx={a + (b - a) * ((f / 34 + d) % 1)} cy="540" r="22" fill={t.acento} stroke="#4a3405" strokeWidth="5" />)}
            </g>
          );
        })}
      </svg>
      {p.nodos.map(([tit, sub]: [string, string], i: number) => (
        <div key={i} style={{position: 'absolute', left: x(i), top: 420, width: ancho, height: 240, background: '#f6eed8', border: `8px solid ${t.acento}`, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', transform: `scale(${sp(f, i * 12)})`, boxShadow: '0 20px 50px rgba(0,0,0,.4)'}}>
          <div style={{fontFamily: T, fontWeight: 700, fontSize: talla(tit, 64, ancho - 40, 0.52), color: '#1b140a'}}>{tit}</div>
          <div style={{fontFamily: X, fontWeight: 500, fontSize: 32, color: '#4b3b1e', padding: '0 12px'}}>{sub}</div>
        </div>
      ))}
      {p.vuelta && <div style={{position: 'absolute', bottom: 200, width: '100%', textAlign: 'center', fontFamily: T, fontSize: 62, color: t.acento, opacity: sp(f, 40)}}>{p.vuelta}</div>}
    </AbsoluteFill>
  );
};

// tres sospechosos. p: {estado: string[], activo: -1..2}
export const Sospechosos: React.FC<Props> = ({t, p}) => {
  const f = useCurrentFrame();
  const quien = [['1', 'ÉL MISMO', 'suicidio'], ['2', 'LA LOGIA Y LA MAFIA', 'venganza'], ['3', 'EL VATICANO', 'silenciarlo']];
  return (
    <AbsoluteFill style={{flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 46}}>
      {quien.map(([n, tit, sub], i) => {
        const v = sp(f, p.entra ? 0 : i * 6);
        const on = p.activo === i;
        const visible = p.hasta === undefined || i <= p.hasta;
        return (
          <div key={n} style={{width: 540, height: 700, background: on ? '#f8f0da' : 'rgba(248,240,218,.82)', color: '#17110a', border: `10px solid ${on ? t.alerta === '#14100c' ? '#14100c' : t.alerta : t.acento}`, transform: `translateY(${(1 - v) * 700 + (on ? -34 + Math.sin(f / 12) * 6 : 0)}px) rotate(${(i - 1) * 2}deg)`, opacity: visible ? 1 : 0.18, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', boxShadow: '0 30px 60px rgba(0,0,0,.5)'}}>
            <div style={{fontFamily: S, fontWeight: 900, fontSize: 250, color: '#8a6414', lineHeight: 1}}>{visible ? n : '?'}</div>
            <div style={{fontFamily: T, fontWeight: 700, fontSize: talla(tit, 74, 500, 0.52), marginTop: 30}}>{visible ? tit : ''}</div>
            <div style={{fontFamily: X, fontWeight: 500, fontSize: 40}}>{visible ? sub : ''}</div>
            {p.estado?.[i] && (
              <div style={{position: 'absolute', bottom: 18, border: '7px double #a02b1b', color: '#a02b1b', background: '#fff8e8', fontFamily: T, fontWeight: 700, fontSize: talla(p.estado[i], 48, 470, 0.55), padding: '2px 18px', transform: `rotate(-8deg) scale(${2 - sp(f, 20 + i * 6, 220)})`}}>{p.estado[i]}</div>
            )}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// cola limpia para la pantalla final: solo un rotulo arriba
export const Cola: React.FC<Props> = ({t, p}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 90}}>
      <div style={{fontFamily: S, fontWeight: 900, fontSize: 72, color: t.tinta, opacity: sp(f, 0)}}>{p.texto}</div>
      <div style={{height: 10, width: 520 * sp(f, 10), background: t.acento, marginTop: 18}} />
    </AbsoluteFill>
  );
};

// llamada a suscribirse. p: {motivo, siguiente?}
export const Llamada: React.FC<Props> = ({t, p}) => {
  const f = useCurrentFrame();
  const clic = sp(f, 40, 240);
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: 50}}>
      <div style={{fontFamily: S, fontWeight: 900, fontSize: talla(p.motivo, 86, 1650, 0.54), color: t.tinta, opacity: sp(f, 0), textAlign: 'center'}}>{p.motivo}</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 46}}>
        <div style={{background: f > 40 ? '#555' : '#d3201a', color: '#fff', fontFamily: T, fontWeight: 700, fontSize: 70, padding: '18px 60px', borderRadius: 60, transform: `scale(${f > 40 ? 0.9 + 0.1 * clic : sp(f, 8)})`}}>{f > 40 ? 'SUSCRITO' : 'SUSCRÍBETE'}</div>
        <svg width="150" height="150" viewBox="0 0 24 24" style={{transform: `rotate(${Math.sin(f / 2.5) * (f > 45 ? 18 : 0)}deg)`, transformOrigin: '50% 10%'}}>
          <path d="M12 2a6 6 0 0 0-6 6v4l-2 4h16l-2-4V8a6 6 0 0 0-6-6zm-2.2 16a2.3 2.3 0 0 0 4.4 0z" fill={t.acento} />
        </svg>
      </div>
      {p.siguiente && <div style={{fontFamily: X, fontWeight: 800, fontSize: 50, color: t.acento, opacity: sp(f, 30)}}>{p.siguiente}</div>}
    </AbsoluteFill>
  );
};
