// mezcla voz + cama + golpes suaves en sellos y portadas (separados al menos 25 s) con ffmpeg
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const t = JSON.parse(fs.readFileSync('src/tiempos.json', 'utf8'));
const plan = fs.readFileSync('src/plan.ts', 'utf8');
const orden = {};
const golpes = [];
for (const p of t) {
  const cap = parseInt(p.cap, 10);
  const k = (orden[cap] = (orden[cap] ?? -1) + 1);
  const linea = plan.split('\n').find((l) => l.startsWith(`  '${cap}.${k}':`)) ?? '';
  if (/'Capitulo'|s: [DCN]\b/.test(linea) && p.inicio > 3) {
    const g = Math.round((p.inicio + 0.05) * 1000);
    if (!golpes.length || g - golpes[golpes.length - 1] >= 25000) golpes.push(g);
  }
}
const args = ['-y', '-loglevel', 'error', '-i', 'public/audio/voz.m4a', '-stream_loop', '-1', '-i', 'public/audio/cama.m4a'];
golpes.forEach(() => args.push('-i', 'public/audio/golpe.wav'));
const f = ['[0]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo,volume=1.3[v]', '[1]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo,volume=0.07[c]', ...golpes.map((g, i) => `[${i + 2}]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo,volume=0.25,adelay=${g}:all=1[g${i}]`)];
f.push(`[v][c]${golpes.map((_, i) => `[g${i}]`).join('')}amix=inputs=${golpes.length + 2}:normalize=0:duration=first,apad=pad_dur=1,loudnorm=I=-15:TP=-1.8,aresample=48000,aformat=channel_layouts=stereo[o]`);
args.push('-filter_complex', f.join(';'), '-map', '[o]', '-c:a', 'aac', '-b:a', '192k', 'mezcla.m4a');
execFileSync('ffmpeg', args);
console.log('golpes', golpes.length);
