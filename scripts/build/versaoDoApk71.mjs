/**
 * A versão do jogo que está DENTRO de um APK do VIDA: o APK leva a build inteira em `assets/public/`, com o `versao.json`
 * dela. Lê o índice do zip (o APK é um zip) e abre só esse arquivo. Null: APK de antes da VIDA 71, ou que não se entende.
 */
import { inflateRawSync } from 'node:zlib';

/** @param {Buffer} b @returns {string | null} */
export function versaoDoApk71(b) {
  try {
    const fim = b.lastIndexOf(Buffer.from([0x50, 0x4b, 5, 6]));
    if (fim < 0) return null;
    let p = b.readUInt32LE(fim + 16);
    for (let n = b.readUInt16LE(fim + 10); n > 0 && b.readUInt32LE(p) === 0x02014b50; n--) {
      const nome = b.readUInt16LE(p + 28), extra = b.readUInt16LE(p + 30), nota = b.readUInt16LE(p + 32);
      if (b.toString('utf8', p + 46, p + 46 + nome) === 'assets/public/versao.json') {
        const local = b.readUInt32LE(p + 42), dados = local + 30 + b.readUInt16LE(local + 26) + b.readUInt16LE(local + 28);
        const cru = b.subarray(dados, dados + b.readUInt32LE(p + 20));
        const v = JSON.parse((b.readUInt16LE(p + 10) === 8 ? inflateRawSync(cru) : cru).toString('utf8')).versao;
        return typeof v === 'string' && /^\d+(\.\d+)*$/.test(v) ? v : null;
      }
      p += 46 + nome + extra + nota;
    }
  } catch { /* não é um APK que se entenda */ }
  return null;
}
