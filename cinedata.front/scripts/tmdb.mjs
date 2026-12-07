// Consulta a API do TMDB (só leitura) e imprime o JSON, sem expor o token. Feito para as rodadas automáticas
// (job das Cenas), que não podem montar o token no shell:
//
//   node scripts/tmdb.mjs /search/movie query="O Palhaço" year=2011 language=pt-BR
//   node scripts/tmdb.mjs /movie/<id> language=pt-BR
//   node scripts/tmdb.mjs /movie/<id>/images include_image_language=null
//
// As imagens em si (https://image.tmdb.org/t/p/w780/<arquivo>.jpg) são públicas: baixe com curl -s.
// Token: variável TMDB_TOKEN ou o user-secret Tmdb:Token do projeto CineData.Ingestion (nunca no repositório).
import { execFileSync } from 'node:child_process';

const [caminho, ...parametros] = process.argv.slice(2);
if (!caminho?.startsWith('/')) throw new Error('uso: node scripts/tmdb.mjs /caminho/da/api [chave=valor ...]');

const token =
  process.env.TMDB_TOKEN ??
  execFileSync('dotnet', ['user-secrets', 'list', '--project', new URL('../../cinedata.back/src/CineData.Ingestion', import.meta.url).pathname], { encoding: 'utf8' })
    .match(/^Tmdb:Token = (.+)$/m)?.[1];
if (!token) throw new Error('sem token do TMDB (TMDB_TOKEN ou dotnet user-secrets)');

const url = new URL(`https://api.themoviedb.org/3${caminho}`);
for (const p of parametros) {
  const i = p.indexOf('=');
  if (i < 1) throw new Error(`parâmetro sem "=": ${p}`);
  url.searchParams.set(p.slice(0, i), p.slice(i + 1));
}

const r = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
if (!r.ok) throw new Error(`TMDB ${r.status} em ${url.pathname}`);
console.log(JSON.stringify(await r.json(), null, 2));
