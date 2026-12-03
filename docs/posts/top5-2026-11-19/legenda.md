# Top 5 da semana · 19 a 25/11/2026

Carrossel de 6 slides 1080×1350, nesta ordem. Mesmo modelo dos Top 5 anteriores. A história da semana: Jogos Vorazes:
Amanhecer na Colheita estreou com 1,2 milhão de ingressos, 61% de tudo o que os cinemas venderam na semana. Publicar na
sexta, 04/12 (volta da cadência depois da pausa).

| Slide | Arquivo | Conteúdo |
| --- | --- | --- |
| 1 | `slide-01.png` | capa do nº 1: Jogos Vorazes: Amanhecer na Colheita (pôster), 1.202.501 ingressos em 2.086 salas; "Estreia com 61% de todos os ingressos da semana" |
| 2 | `slide-02.png` | a saga no Brasil: A Esperança – Parte 1 4,8 mi; O Final 4,4; Em Chamas 3,6; A Cantiga 2,0; Jogos Vorazes 1,9; Amanhecer na Colheita 1,7 mi em 12 dias (até 29/11); a semana de estreia = 1,6 vezes a 1ª semana cheia de A Cantiga (742 mil) |
| 3 | `slide-03.png` | ranking do Top 5 com pôsteres e a posição da semana anterior |
| 4 | `slide-04.png` | o que mudou: Eu Sou o Rocky estreia em 2º; Os Farofeiros 3 cai para 3º (828 mil no total); saíram Godzilla Minus Zero e Velozes e Furiosos |
| 5 | `slide-05.png` | a semana em números: 1,99 milhão (▲ 66,7%); sexta 20/11, feriado da Consciência Negra, com 513 mil (320 mil de Jogos Vorazes); Top 5 com 86,3%; nacionais com 11,4% (78% disso de Os Farofeiros 3) |
| 6 | `slide-06.png` | os 5 pôsteres em leque e "Qual desses você viu?" |

```bash
cd cinedata.front
node scripts/exportar-slides.mjs /marca/top5-2026-11-19 ../docs/posts/top5-2026-11-19 http://localhost:4331
```

Números da publicação da ANCINE de 30/11/2026 (dados até 29/11; último dia consolidado 25/11).

## Legenda

Contagem: 1.079 caracteres (limite do Instagram: 2.200).

```text
Jogos Vorazes chegou com tudo: 1,2 milhão de ingressos na semana de estreia, 61% de tudo o que os cinemas do Brasil venderam. 🏹🔥

O Top 5 de 19 a 25/11 (quinta a quarta), com a posição da semana anterior:
1. Jogos Vorazes: Amanhecer na Colheita: 1.202.501 (estreia)
2. Eu Sou o Rocky: 220.102 (estreia)
3. Os Farofeiros 3 🇧🇷: 178.246 (era 1º, ▼ 31%)
4. Ebenezer e os Fantasmas do Natal: 71.978 (era 3º, ▼ 44%)
5. O Gatola da Cartola: 42.175 (era 6º, ▼ 34%)

Com a pré-estreia de 18/11 e os dias até 29/11, Amanhecer na Colheita já soma 1,7 milhão em 12 dias. Está perto de Jogos Vorazes (2012, 1,9 mi) e de A Cantiga dos Pássaros e das Serpentes (2023, 2,0 mi). O recorde da saga no Brasil é A Esperança – Parte 1: 4,8 milhões.

Foram 1,99 milhão de ingressos na semana, 66,7% a mais que na anterior. O melhor dia foi a sexta, 20/11, feriado da Consciência Negra: 513 mil.

Qual desses você viu? Conta aqui nos comentários. 👇
A matéria completa está no link da bio.

Fonte: ANCINE (dados abertos). Pôsteres: TMDB.

#jogosvorazes #bilheteria #cinema #cinemabrasileiro #eusouorocky
```

Link da matéria (bio ou story):
`https://cinedatabr.tech/materias/top-5-semana-2026-11-19?utm_source=instagram&utm_medium=post&utm_campaign=top5-2026-11-19`

## Números e como conferir

Export do site (`cinedata.front/dados`, gerado em 03/12/2026 com a publicação da ANCINE até 29/11) e banco local.

| Número | Valor | Fonte |
| --- | --- | --- |
| Top 5 de 19 a 25/11 | 1.202.501 / 220.102 / 178.246 / 71.978 / 42.175 | `dados/semana/2026-11-19.json`, `ranking` (sem o código genérico Shows e Musicais, 45.199, 5º no ranking bruto) |
| Semana anterior (12 a 18/11, revisada na publicação de 30/11) | Os Farofeiros 3 258.493 (1º); Jogos Vorazes 152.971 (2º, só a pré-estreia); Ebenezer 129.336 (3º); Godzilla 89.524 (4º); Velozes e Furiosos 87.933 (5º); O Gatola 63.942 (6º) | `dados/semana/2026-11-12.json` |
| Variações | Os Farofeiros 3 ▼ 31,0%; Ebenezer ▼ 44,3%; O Gatola ▼ 34,0% | `variacaoPct` |
| Fatia de Jogos Vorazes | 1.202.501 ÷ 1.987.005 = 60,5% (61%) | `ranking` e `periodo.publico` |
| Jogos Vorazes até 29/11 | 1.722.615 (18/11 a 29/11, 12 dias); 1.355.472 até 25/11 | 1ª consulta |
| A saga (consolidado, desde 2009) | Jogos Vorazes 1.935.817 (2012); Em Chamas 3.578.072 (2013, dois códigos: 3.552.801 + 25.271); A Esperança – Parte 1 4.810.035 (2014); A Esperança – O Final 4.427.499 (2015); A Cantiga 2.040.648 (2023) | 2ª consulta |
| A Cantiga, estreia | 248.168 no feriado de 15/11/2023 (dia de estreia); 1ª semana cheia (16 a 22/11/2023) 742.276; 1.202.501 ÷ 742.276 = 1,6 | 3ª consulta |
| Eu Sou o Rocky | 220.102 em 984 salas; pré-estreia de 10.046 em 14/11 | `ranking` e banco |
| Os Farofeiros 3 | 827.638 até 25/11 | `sum(publico)` de `sessoes` |
| Saíram do Top 5 | Godzilla Minus Zero 4º → 7º (27.836); Velozes e Furiosos 5º → 3.491, fora do Top 10 | `ranking` e `agregado_semana_obra` |
| Público da semana | 1.987.005 (▲ 66,7% sobre 1.192.316) | `periodo.publico` e `resumo` |
| Dias | sexta 20/11 (feriado) 513.341, Jogos Vorazes 319.793; sábado 21/11 471.384 | 4ª consulta |
| Top 5 | 1.715.002 de 1.987.005 = 86,3%, entre 125 filmes | `ranking` e `resumo.obras` |
| Nacionais | 11,4% (227.373); 28,2% na semana anterior; Os Farofeiros 3 = 78% dos nacionais | `origem` |

```sql
-- 1. Jogos Vorazes dia a dia
select data_exibicao, sum(publico) from sessoes where codigo_obra = 'E2600327900000' group by 1 order by 1;

-- 2. A saga no consolidado
select titulo, min(data_lancamento), sum(publico_total) from lancamentos where titulo ilike '%HUNGER GAMES%' group by 1 order by 2;

-- 3. A Cantiga: dia de estreia e primeiras semanas
select data_exibicao, sum(publico) from sessoes where codigo_obra = 'E2300444800000' and data_exibicao < '2023-11-23' group by 1 order by 1;
select semana, publico, salas from agregado_semana_obra where codigo_obra = 'E2300444800000' order by 1 limit 3;

-- 4. Dias da semana
select data_exibicao, sum(publico) from sessoes where data_exibicao between '2026-11-19' and '2026-11-25' group by 1 order by 2 desc;
```

**Régua da saga:** filmes antigos pelo consolidado de lançamentos; o novo pela soma das sessões (ainda em cartaz).
Jogos Vorazes (2012) está no consolidado porque saiu depois de 2009.

**A Cantiga:** a "semana" de 09 a 15/11/2023 na tabela semanal é só o dia de estreia (o feriado de 15/11). A régua usa a
1ª semana cheia, de 16 a 22/11/2023. O Top 5 de 12/11 (não publicado no feed) tinha esse erro; a matéria dele foi
corrigida em 03/12.

## Fatos de fora da ANCINE (conferidos em 03/12/2026)

| Fato | Fontes |
| --- | --- |
| Eu Sou o Rocky (I Play Rocky): cinebiografia sobre como Sylvester Stallone fez Rocky, Um Lutador (1976); direção de Peter Farrelly; Anthony Ippolito como Stallone; estreia no Brasil em 19/11/2026 (Diamond Filmes) | [Diario de Pernambuco](https://www.diariodepernambuco.com.br/viver/2026/11/11729451-eu-sou-o-rocky-reconstitui-luta-de-stallone-para-conquistar-seu-lugar-de-astro-em-hollywood.html), [O Povo (15/11/2026)](https://www.opovo.com.br/vidaearte/2026/11/15/eu-sou-o-rocky-mostra-luta-de-stallone-para-chegar-aos-cinemas.html), [Omelete](https://www.omelete.com.br/filmes/eu-sou-o-rocky-dubladores-stallone) |
| 20/11 é feriado nacional (Dia Nacional de Zumbi e da Consciência Negra) | Lei 14.759/2023 |
