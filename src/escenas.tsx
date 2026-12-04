// Escenas propias de este video: aula rural, las tres teorias, hipodromo/casino, prensa de Zeta,
// ranking Forbes con avatares circulares, mapa de rutas (mismo motor del canal), balanza del dictamen.
// Solo graficos vectoriales parametricos (nunca una ilustracion de una persona o escena concreta a modo de dibujo):
// siluetas sin rostro, cifras, documentos-recreacion y diagramas, igual que el resto del canal.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {geoMercator, geoPath} from 'd3-geo';
import {feature} from 'topojson-client';
import mundo from 'world-atlas/countries-50m.json';
import {Props, T, S, X, iv, sp, talla} from './base';

const Titulo: React.FC<{t: any; texto?: string}> = ({t, texto}) => {
  const f = useCurrentFrame();
  if (!texto) return null;
  return <div style={{position: 'absolute', top: 56, left: 80, right: 80, textAlign: 'center', fontFamily: T, fontWeight: 700, fontSize: talla(texto, 82, 1700, 0.52), color: t.tinta, textShadow: '0 4px 18px rgba(0,0,0,.65)', opacity: sp(f, 4)}}>{texto}</div>;
};

// aula rural: pizarra con tiza que escribe sola, pupitres en perspectiva. p: {texto?, escrito?}
export const Aula: React.FC<Props> = ({t, dur, p}) => {
  const f = useCurrentFrame();
  const letras = Math.floor(iv(f, 6, dur * 0.7) * (p.escrito ?? 'ATLACOMULCO').length);
  return (
    <AbsoluteFill>
      <svg width="1920" height="1080">
        <rect width="1920" height="1080" fill="#2a3326" />
        <rect x="260" y="140" width="1400" height="620" fill="#1d2a1c" stroke="#5a4226" strokeWidth="18" />
        <text x="960" y="470" textAnchor="middle" fontFamily={M_FONT} fontWeight="700" fontSize="120" fill="#e8e2c8" letterSpacing="6">{(p.escrito ?? 'ATLACOMULCO').slice(0, letras)}</text>
        <rect x={300 + ((f * 3) % 1300)} y="610" width="46" height="18" fill="#f3ead3" opacity={0.9} />
        {Array.from({length: 4}, (_, i) => (
          <g key={i} transform={`translate(${340 + i * 330} 880)`}>
            <rect width="220" height="24" fill="#5a4226" />
            <rect x="20" y="24" width="20" height="160" fill="#3a2d18" />
            <rect x="180" y="24" width="20" height="160" fill="#3a2d18" />
          </g>
        ))}
        <circle cx="1740" cy="220" r="70" fill="#f3d27a" opacity="0.7" />
      </svg>
      <Titulo t={t} texto={p.texto} />
    </AbsoluteFill>
  );
};
const M_FONT = 'Courier New, monospace';

// las tres teorias (equivalente a "sospechosos" de otros videos, con datos propios). p: {estado?, activo, hasta?, entra?}
export const Teorias: React.FC<Props> = ({t, p}) => {
  const f = useCurrentFrame();
  const quien: [string, string, string][] = [['1', 'NEGOCIOS LÍCITOS', 'inteligencia y contactos'], ['2', 'NARCOTRÁFICO', 'informe filtrado, 1997'], ['3', 'EL PERIODISTA', 'el hijo y el hipódromo']];
  return (
    <AbsoluteFill style={{flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 46}}>
      {quien.map(([n, tit, sub], i) => {
        const v = sp(f, p.entra ? 0 : i * 6);
        const on = p.activo === i;
        const visible = p.hasta === undefined || i <= p.hasta;
        return (
          <div key={n} style={{width: 540, height: 700, background: on ? '#f8f0da' : 'rgba(248,240,218,.82)', color: '#17110a', border: `10px solid ${on ? (t.alerta === '#14100c' ? '#14100c' : t.alerta) : t.acento}`, transform: `translateY(${(1 - v) * 700 + (on ? -34 + Math.sin(f / 12) * 6 : 0)}px) rotate(${(i - 1) * 2}deg)`, opacity: visible ? 1 : 0.18, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', boxShadow: '0 30px 60px rgba(0,0,0,.5)'}}>
            <div style={{fontFamily: S, fontWeight: 900, fontSize: 250, color: '#8a6414', lineHeight: 1}}>{visible ? n : '?'}</div>
            <div style={{fontFamily: T, fontWeight: 700, fontSize: talla(tit, 62, 500, 0.52), marginTop: 30, textAlign: 'center'}}>{visible ? tit : ''}</div>
            <div style={{fontFamily: X, fontWeight: 500, fontSize: 36, textAlign: 'center', padding: '0 20px'}}>{visible ? sub : ''}</div>
            {p.estado?.[i] && (
              <div style={{position: 'absolute', bottom: 18, border: '7px double #a02b1b', color: '#a02b1b', background: '#fff8e8', fontFamily: T, fontWeight: 700, fontSize: talla(p.estado[i], 44, 470, 0.55), padding: '2px 18px', transform: `rotate(-8deg) scale(${2 - sp(f, 20 + i * 6, 220)})`}}>{p.estado[i]}</div>
            )}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// hipodromo / casino nocturno con luces de neon y pista de carreras. p: {texto?}
export const Hipodromo: React.FC<Props> = ({t, dur, p}) => {
  const f = useCurrentFrame();
  const avance = iv(f, 0, dur);
  return (
    <AbsoluteFill>
      <svg width="1920" height="1080">
        <rect width="1920" height="1080" fill="#0a0612" />
        <ellipse cx="960" cy="760" rx="1500" ry="420" fill="none" stroke="#c23a2a" strokeWidth="10" opacity="0.8" />
        <ellipse cx="960" cy="760" rx="1180" ry="300" fill="#1a3a1f" opacity="0.9" />
        <ellipse cx="960" cy="760" rx="1500" ry="420" fill="none" stroke="#f3d27a" strokeWidth="3" strokeDasharray="30 24" strokeDashoffset={-f * 2} opacity="0.7" />
        {Array.from({length: 4}, (_, i) => {
          const ang = (avance * 1.4 + i * 0.22) * Math.PI * 2;
          const x = 960 + Math.cos(ang) * 1340, y = 760 + Math.sin(ang) * 360;
          return <circle key={i} cx={x} cy={y} r="14" fill={i % 2 ? '#e3b341' : '#f4f1ea'} />;
        })}
        {Array.from({length: 9}, (_, i) => (
          <rect key={i} x={120 + i * 200} y="120" width="40" height="340" fill={i % 3 === 0 ? '#ff2d55' : i % 3 === 1 ? '#3ad1ff' : '#ffce3a'} opacity={0.55 + 0.25 * Math.sin(f / 9 + i)} />
        ))}
        <rect x="200" y="520" width="1520" height="90" fill="#1b1424" stroke={t.acento} strokeWidth="4" />
        <text x="960" y="585" textAnchor="middle" fontFamily={S} fontWeight="900" fontSize="60" fill={t.acento} letterSpacing="8">HIPÓDROMO · APUESTAS</text>
      </svg>
      <Titulo t={t} texto={p.texto} />
    </AbsoluteFill>
  );
};

// primera plana de periodico que se despliega, sin texto inventado de mas. p: {titular, cab?, texto?}
export const Prensa: React.FC<Props> = ({t, dur, p}) => {
  const f = useCurrentFrame();
  const v = sp(f, 0);
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <div style={{width: 1240, minHeight: 820, background: '#efe9da', boxShadow: '0 40px 100px rgba(0,0,0,.55)', padding: '54px 80px', color: '#161310', transform: `translateY(${(1 - v) * 900}px) rotate(-1deg)`}}>
        <div style={{fontFamily: S, fontWeight: 900, fontSize: 46, borderBottom: '6px solid #161310', paddingBottom: 14, marginBottom: 10, textTransform: 'uppercase'}}>{p.cab ?? 'SEMANARIO ZETA · TIJUANA'}</div>
        <div style={{fontFamily: S, fontWeight: 900, fontSize: talla(p.titular, 96, 1080, 0.46), lineHeight: 1.08, opacity: sp(f, 10)}}>{p.titular}</div>
        <div style={{position: 'absolute', left: 80, bottom: 40, fontFamily: X, fontSize: 24, opacity: 0.55}}>RECREACIÓN ORIENTATIVA</div>
        <div style={{position: 'absolute', right: 0, bottom: 0, width: 160, height: 160, background: 'linear-gradient(135deg, transparent 50%, #c9bfa0 50%)'}} />
      </div>
      <Titulo t={t} texto={p.texto} />
    </AbsoluteFill>
  );
};

// ranking tipo Forbes: lista con avatares circulares (siluetas, nunca rostros), nombre y cifra. p: {titulo, filas: [[nombre, cifra]]}
export const Ranking: React.FC<Props> = ({t, p}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{padding: '90px 150px'}}>
      <div style={{fontFamily: S, fontWeight: 900, fontSize: talla(p.titulo, 70, 1620, 0.5), color: t.tinta, marginBottom: 46}}>{p.titulo}</div>
      {p.filas.map(([nombre, cifra]: [string, string], i: number) => {
        const v = sp(f, 8 + i * 10, 60);
        const activo = i === p.filas.length - 1;
        return (
          <div key={nombre} style={{display: 'flex', alignItems: 'center', gap: 30, marginBottom: 26, opacity: v, transform: `translateX(${(1 - v) * -200}px)`}}>
            <div style={{width: 86, height: 86, borderRadius: 86, background: activo ? t.alerta : '#f6eed8', border: `5px solid ${t.acento}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <svg width="48" height="48" viewBox="0 0 24 24"><circle cx="12" cy="8" r="5" fill={activo ? '#fff8e8' : '#4b3b1e'} /><path d="M3 21c0-4 4-7 9-7s9 3 9 7" fill={activo ? '#fff8e8' : '#4b3b1e'} /></svg>
            </div>
            <div style={{flex: 1, fontFamily: T, fontWeight: activo ? 900 : 700, fontSize: 52, color: activo ? t.acento : t.tinta}}>{i + 1}. {nombre}</div>
            <div style={{fontFamily: X, fontWeight: 800, fontSize: 56, color: activo ? t.acento : t.tinta}}>{cifra}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// balanza del dictamen (identica al resto del canal: es la marca visual del veredicto)
export const Balanza: React.FC<Props> = ({t, p}) => {
  const f = useCurrentFrame();
  const g = p.inclina * 13 * sp(f, 8, 40) + Math.sin(f / 16) * 1.2;
  const r = (g * Math.PI) / 180;
  const plato = (lado: -1 | 1, texto: string) => {
    const x = 960 + lado * 520 * Math.cos(r), y = 360 + lado * 520 * Math.sin(r);
    return (
      <g>
        <path d={`M${x} ${y} L${x - 190} ${y + 230} M${x} ${y} L${x + 190} ${y + 230}`} stroke={t.tinta} strokeWidth="5" />
        <path d={`M${x - 210} ${y + 230} q210 150 420 0Z`} fill={t.acento} />
        <text x={x} y={y + 400} textAnchor="middle" fontFamily={T} fontWeight="700" fontSize={talla(texto, 62, 640, 0.52)} fill={t.tinta}>{texto}</text>
      </g>
    );
  };
  return (
    <AbsoluteFill>
      <svg width="1920" height="1080">
        <path d="M960 340 V880 M760 900 H1160" stroke={t.acento} strokeWidth="30" strokeLinecap="round" />
        <line x1={960 - 520 * Math.cos(r)} y1={360 - 520 * Math.sin(r)} x2={960 + 520 * Math.cos(r)} y2={360 + 520 * Math.sin(r)} stroke={t.acento} strokeWidth="24" strokeLinecap="round" />
        <circle cx="960" cy="360" r="40" fill={t.alerta} />
        {plato(-1, p.izq)}
        {plato(1, p.der)}
      </svg>
      <Titulo t={t} texto={p.texto} />
    </AbsoluteFill>
  );
};

const paises = (feature(mundo as any, (mundo as any).objects.countries) as any).features;
export const LUGARES: Record<string, [number, number, string]> = {
  toluca: [-99.65, 19.29, 'TOLUCA'], atlacomulco: [-99.87, 19.8, 'ATLACOMULCO'], cdmx: [-99.13, 19.43, 'CIUDAD DE MÉXICO'],
  tijuana: [-117.03, 32.51, 'TIJUANA'], washington: [-77.04, 38.9, 'WASHINGTON D.C.'], nueva: [-74, 40.7, 'NUEVA YORK'],
};

// mapa con rutas (mismo motor que en otros videos del canal, con lugares mexicanos). p: {rutas, puntos, vista, hasta?, texto?}
export const Mapa: React.FC<Props> = ({t, cap, dur, p}) => {
  const f = useCurrentFrame();
  const x = iv(f, 0, dur);
  const a = p.vista, b = p.hasta ?? [p.vista[0], p.vista[1], p.vista[2] * 1.1];
  const proj = geoMercator().center([a[0] + (b[0] - a[0]) * x, a[1] + (b[1] - a[1]) * x]).scale(a[2] + (b[2] - a[2]) * x).translate([960, 560]);
  const path = geoPath(proj);
  const claro = cap === 6 || cap === 7;
  const usados = new Set<string>([...(p.puntos ?? []), ...(p.rutas ?? []).flat()]);
  return (
    <AbsoluteFill>
      <svg width="1920" height="1080">
        {paises.map((g: any, i: number) => <path key={i} d={path(g) ?? ''} fill={claro ? '#b9a87c' : '#27406e'} stroke={claro ? '#efe6d0' : '#6f8fc9'} strokeWidth="1.2" opacity={claro ? 0.9 : 0.85} />)}
        {(p.rutas ?? []).map(([de, hasta]: [string, string], i: number) => {
          const A = proj([LUGARES[de][0], LUGARES[de][1]])!, B = proj([LUGARES[hasta][0], LUGARES[hasta][1]])!;
          const cx = (A[0] + B[0]) / 2, cy = (A[1] + B[1]) / 2 - Math.hypot(B[0] - A[0], B[1] - A[1]) * 0.28;
          const v = iv(f, 6 + i * 16, 6 + i * 16 + 30);
          const k = (f / 45 + i * 0.3) % 1;
          const q = (u: number, i0: number, c: number, i1: number) => (1 - u) * (1 - u) * i0 + 2 * (1 - u) * u * c + u * u * i1;
          return (
            <g key={i}>
              <path d={`M${A[0]} ${A[1]} Q${cx} ${cy} ${B[0]} ${B[1]}`} fill="none" stroke={t.acento} strokeWidth="9" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - v} />
              {v >= 1 && <circle cx={q(k, A[0], cx, B[0])} cy={q(k, A[1], cy, B[1])} r="15" fill="#fff" stroke={t.acento} strokeWidth="6" />}
            </g>
          );
        })}
        {[...usados].map((id, i) => {
          const [lon, lat, nombre] = LUGARES[id];
          const [px, py] = proj([lon, lat])!;
          const v = sp(f, 4 + i * 8);
          return (
            <g key={id} opacity={v}>
              <circle cx={px} cy={py} r={14 + ((f + i * 9) % 30)} fill="none" stroke={t.alerta} strokeWidth="4" opacity={1 - ((f + i * 9) % 30) / 30} />
              <circle cx={px} cy={py} r="13" fill={t.alerta} />
              <text x={px} y={py - 28} textAnchor="middle" fontFamily={T} fontWeight="700" fontSize="38" fill="#fff" stroke="#101010" strokeWidth="9" paintOrder="stroke">{nombre}</text>
            </g>
          );
        })}
      </svg>
      <Titulo t={t} texto={p.texto} />
    </AbsoluteFill>
  );
};
