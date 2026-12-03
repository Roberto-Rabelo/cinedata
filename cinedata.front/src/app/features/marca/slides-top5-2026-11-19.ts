import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { corOrigem, formatar, rotuloOrigem } from '../../shared/formatar';
import { urlPoster } from '../../shared/ui/cartaz';
import { Slide } from './slide';

interface ItemTop5 {
  posicao: number;
  titulo: string;
  origem: 'Nacional' | 'Estrangeira';
  publico: number;
  salas: number;
  /** Posição na semana anterior; nula quando o filme estreou. */
  anterior: number | null;
  /** Variação sobre a semana anterior; nula na estreia. */
  variacao: number | null;
  /** Texto no lugar de "estreia". */
  rotulo?: string;
  poster: string;
}

/**
 * Top 5 da semana de 19 a 25/11/2026 (publicação da ANCINE de 30/11, com dados até 29/11), comparado com a de 12 a
 * 18/11 revisada. Mesmos números de dados/semana/2026-11-19.json e 2026-11-12.json; a saga no consolidado de
 * lançamentos e o acumulado de Amanhecer na Colheita nas sessões até 29/11. O código genérico "Shows e Musicais" (5º no
 * ranking bruto) fica de fora, como nos outros posts. Conferência em docs/posts/top5-2026-11-19/legenda.md.
 */
const semana = {
  inicio: '2026-11-19',
  fim: '2026-11-25',
  publico: 1_987_005,
  publicoAnterior: 1_192_316,
  /** O melhor dia: a sexta, 20/11, feriado da Consciência Negra. */
  feriado: 513_341,
  feriadoJogosVorazes: 319_793,
  obras: 125,
  nacionalPct: 11.4,
  nacionalAnteriorPct: 28.2,
  farofeirosNoNacional: 78,
  top5: <ItemTop5[]>[
    // Na semana anterior era 2º só com a pré-estreia de 18/11; esta é a semana de estreia em circuito.
    { posicao: 1, titulo: 'Jogos Vorazes: Amanhecer na Colheita', origem: 'Estrangeira', publico: 1_202_501, salas: 2_086, anterior: null, variacao: null, rotulo: 'estreia', poster: '/ibZ6GSHtCeC7fLDJ2uyXNemgYwr.jpg' },
    { posicao: 2, titulo: 'Eu Sou o Rocky', origem: 'Estrangeira', publico: 220_102, salas: 984, anterior: null, variacao: null, poster: '/vXT9vzSqNypCydx0x7QXizN4CNO.jpg' },
    { posicao: 3, titulo: 'Os Farofeiros 3', origem: 'Nacional', publico: 178_246, salas: 926, anterior: 1, variacao: -31.0, poster: '/8VINm6QWFqh2GgNQxIb9scxxe9w.jpg' },
    { posicao: 4, titulo: 'Ebenezer e os Fantasmas do Natal', origem: 'Estrangeira', publico: 71_978, salas: 731, anterior: 3, variacao: -44.3, poster: '/7MBeM27NNcCYUszjTNYJUycPDhV.jpg' },
    { posicao: 5, titulo: 'O Gatola da Cartola', origem: 'Estrangeira', publico: 42_175, salas: 603, anterior: 6, variacao: -34.0, poster: '/sAUr79TPVXMmZrpsqGh6xTH9jy6.jpg' },
  ],
  /** A saga no Brasil: consolidado de lançamentos (desde 2009) e, para o filme novo, as sessões até 29/11. */
  saga: [
    { titulo: 'A Esperança – Parte 1', ano: 2014, publico: 4_810_035 },
    { titulo: 'A Esperança – O Final', ano: 2015, publico: 4_427_499 },
    { titulo: 'Em Chamas', ano: 2013, publico: 3_578_072 },
    { titulo: 'A Cantiga dos Pássaros…', ano: 2023, publico: 2_040_648 },
    { titulo: 'Jogos Vorazes', ano: 2012, publico: 1_935_817 },
    { titulo: 'Amanhecer na Colheita', ano: 2026, publico: 1_722_615, atual: true },
  ],
  /** 1ª semana inteira de A Cantiga (16 a 22/11/2023), depois da estreia no feriado de 15/11. */
  cantigaSemana: 742_276,
  sairam: [
    { titulo: 'Godzilla', de: 4, para: '7º', poster: '/ebVZ8n64rtHsSItTei4EgTKzPVu.jpg' },
    { titulo: 'Velozes e Furiosos', de: 5, para: 'fora do Top 10', poster: '/rKaaYM4CtuJZFdOA0SZWbaMNHbn.jpg' },
  ],
  farofeiros: { acumulado: 827_638 },
};

const duasCasas = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pct = (parte: number, todo: number) => Math.round((parte / todo) * 1000) / 10;

/**
 * Post do Top 5 da semana de 19 a 25/11 (6 slides 1080×1350): capa do nº 1, Amanhecer na Colheita na saga, ranking
 * com a posição anterior, o que mudou, a semana em números e a pergunta.
 */
@Component({
  selector: 'cd-slides-top5-2026-11-19',
  imports: [Slide, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './slides-comum.css',
  host: { '[class.exportar]': 'exportar() !== undefined' },
  template: `
    @if (exportar() === undefined) {
      <header class="conteudo cabecalho">
        <a routerLink="/marca" class="secundario">← Marca</a>
        <h1>Top 5 da semana · {{ periodo }}</h1>
        <p class="secundario">6 slides 1080×1350, com os pôsteres (TMDB) e a comparação com a semana anterior.</p>
      </header>
    }
    <div class="slides">
      <!-- 1. Capa: o nº 1 -->
      <cd-slide [numero]="1" [total]="6" credito="Pôster: TMDB">
        <span class="rotulo">Top 5 da semana · {{ periodo }}</span>
        <div class="capa-n1">
          <div class="cartaz-luz">
            <img class="borrado" [src]="poster(primeiro.poster)" alt="" />
            <img class="nitido" [src]="poster(primeiro.poster)" alt="" />
          </div>
          <div>
            <p class="lugar">nº 1</p>
            <p class="filme longo">{{ primeiro.titulo }}</p>
            <p class="numero">{{ formatar.inteiro(primeiro.publico) }}</p>
            <p class="sub">ingressos em {{ formatar.inteiro(primeiro.salas) }}&nbsp;salas</p>
          </div>
        </div>
        <p class="manchete">Estreia com <span class="destaque">{{ fatiaPrimeiro }}%</span> de todos os ingressos da&nbsp;semana.</p>
        <p class="arraste">Arraste →</p>
      </cd-slide>

      <!-- 2. A saga -->
      <cd-slide [numero]="2" [total]="6" credito="Fonte: ANCINE">
        <span class="rotulo">Jogos Vorazes no Brasil</span>
        <p class="manchete duelo-titulo">Em 12 dias, {{ umaCasaMi(atual.publico) }} milhão.</p>
        <ol class="franquia saga">
          @for (f of semana.saga; track f.titulo) {
            <li [class.atual]="f.atual">
              <span class="nome">{{ f.titulo }}<small>{{ f.ano }}{{ f.atual ? ' · até 29/11' : '' }}</small></span>
              <span class="valor">{{ umaCasaMi(f.publico) }} mi</span>
              <span class="trilho"><span class="barra" [style.width.%]="(f.publico / semana.saga[0].publico) * 100"></span></span>
            </li>
          }
        </ol>
        <p class="texto rodape-texto">
          Na semana de estreia, {{ duasCasas.format(primeiro.publico / 1e6) }}&nbsp;mi: {{ vezesCantiga }} vezes a 1ª semana cheia de A&nbsp;Cantiga (742&nbsp;mil).
        </p>
      </cd-slide>

      <!-- 3. Ranking com a posição da semana anterior -->
      <cd-slide [numero]="3" [total]="6" credito="Pôsteres: TMDB">
        <span class="rotulo">Top 5 da semana · {{ periodo }}</span>
        <ol class="ranking">
          @for (item of semana.top5; track item.posicao) {
            <li>
              <span class="pos">{{ item.posicao }}</span>
              <img class="mini" [src]="poster(item.poster)" alt="" />
              <span class="titulo" [class.longo]="item.titulo.length > 22">{{ item.titulo }}</span>
              <span class="valor">{{ formatar.inteiro(item.publico) }}</span>
              <span class="barra" [style.width.%]="(item.publico / primeiro.publico) * 100" [style.background]="cor[item.origem]"></span>
              <span class="detalhe">
                <span class="ponto" [style.background]="cor[item.origem]"></span>{{ origem[item.origem] }} ·
                @if (item.anterior && item.variacao! > 0) {
                  era {{ item.anterior }}º · <span class="alta">▲</span> {{ formatar.decimal(item.variacao!) }}%
                } @else if (item.anterior) {
                  era {{ item.anterior }}º · <span class="queda">▼</span> {{ formatar.decimal(-item.variacao!) }}%
                } @else {
                  <strong>{{ item.rotulo ?? 'estreia' }}</strong>
                }
              </span>
            </li>
          }
        </ol>
      </cd-slide>

      <!-- 4. O que mudou desde a semana passada -->
      <cd-slide [numero]="4" [total]="6" credito="Pôsteres: TMDB">
        <span class="rotulo">Comparando com a semana passada</span>
        <ul class="mudancas">
          <li>
            <img class="medio" [src]="poster(segundo.poster)" alt="" />
            <div>
              <strong>Rocky estreia em 2º</strong>
              <span>Eu Sou o Rocky, a história de como Stallone fez o filme: {{ formatar.inteiro(segundo.publico) }}&nbsp;ingressos.</span>
            </div>
          </li>
          <li>
            <img class="medio" [src]="poster(terceiro.poster)" alt="" />
            <div>
              <strong>Farofeiros 3 cai para 3º</strong>
              <span>Depois de duas semanas no topo; já soma {{ formatar.inteiro(Math.round(semana.farofeiros.acumulado / 1000)) }}&nbsp;mil.</span>
            </div>
          </li>
          <li>
            <span class="dupla">
              @for (f of semana.sairam; track f.titulo) { <img class="medio" [src]="poster(f.poster)" alt="" /> }
            </span>
            <div>
              <strong>Saíram do Top 5</strong>
              <span>
                @for (f of semana.sairam; track f.titulo; let ultimo = $last) {
                  {{ f.titulo }} ({{ f.de }}º → {{ f.para }}){{ ultimo ? '.' : ';' }}
                }
              </span>
            </div>
          </li>
        </ul>
      </cd-slide>

      <!-- 5. A semana em números -->
      <cd-slide [numero]="5" [total]="6">
        <span class="rotulo">A semana em números</span>
        <p class="numero total">{{ duasCasas.format(semana.publico / 1e6) }} mi</p>
        <p class="manchete pequena">de ingressos de {{ periodo }}, <span class="alta">▲</span> {{ formatar.decimal(variacaoSemana) }}% sobre a semana anterior.</p>
        <p class="texto contexto">
          O melhor dia foi a sexta, 20/11, feriado da Consciência Negra: {{ formatar.inteiro(Math.round(semana.feriado / 1000)) }}&nbsp;mil,
          {{ formatar.inteiro(Math.round(semana.feriadoJogosVorazes / 1000)) }}&nbsp;mil deles para Jogos&nbsp;Vorazes.
        </p>
        <ul class="fatos">
          <li><strong>{{ formatar.decimal(fatiaTop5) }}%</strong><span>do público ficou com o Top&nbsp;5, entre {{ semana.obras }} filmes</span></li>
          <li><strong>{{ formatar.decimal(semana.nacionalPct) }}%</strong><span>foram para filmes nacionais ({{ formatar.decimal(semana.nacionalAnteriorPct) }}% antes); Os Farofeiros 3 fez {{ semana.farofeirosNoNacional }}% disso</span></li>
        </ul>
      </cd-slide>

      <!-- 6. Pergunta -->
      <cd-slide [numero]="6" [total]="6" credito="Pôsteres: TMDB">
        <span class="rotulo">Top 5 da semana · {{ periodo }}</span>
        <div class="leque">
          @for (item of semana.top5; track item.posicao; let i = $index) {
            <img [src]="poster(item.poster)" alt="" [style.--i]="i - 2" />
          }
        </div>
        <p class="pergunta">Qual desses você viu?</p>
        <p class="texto chamada">Conta aqui nos comentários. O Top 10 completo e o filme mais visto em cada estado estão em <strong>cinedatabr.tech</strong>.</p>
      </cd-slide>
    </div>
  `,
  styles: `
    img { display: block; object-fit: cover; aspect-ratio: 2 / 3; border-radius: 1.4cqw; box-shadow: 0 0 0 .2cqw var(--cd-linha), 0 2cqw 5cqw rgb(0 0 0 / .5); }
    .queda { color: var(--cd-queda); }
    .alta { color: var(--cd-alta); }

    /* 1 */
    .capa-n1 { flex: 1; display: grid; grid-template-columns: 37cqw 1fr; gap: 5cqw; align-items: end; }
    .cartaz-luz { position: relative; }
    .cartaz-luz .borrado { position: absolute; inset: -6%; width: 112%; filter: blur(7cqw) saturate(1.5); opacity: .55; box-shadow: none; }
    .cartaz-luz .nitido { position: relative; width: 100%; }
    .lugar { font-family: var(--cd-fonte-display); font-weight: 800; font-size: 6cqw; color: var(--cd-projetor); }
    .filme { font-family: var(--cd-fonte-display); font-weight: 800; font-size: 8.4cqw; line-height: .95; letter-spacing: -0.045em; margin: 1cqw 0 4cqw; }
    .capa-n1 .numero { font-size: 8.6cqw; }
    .sub { font-size: 3.8cqw; color: var(--cd-tela-2); margin-top: 1.4cqw; }
    .capa-n1 + .manchete { font-size: 6.4cqw; margin-top: 4cqw; }

    /* 2 */
    .duelo-titulo { font-size: 7cqw; margin-top: 0; }
    .duelo { display: grid; grid-template-columns: 1fr 1fr; gap: 6cqw; margin-top: 3cqw; }
    .lado .cartaz { width: 18cqw; }
    .troca { margin-top: 2.6cqw; font-size: 3.4cqw; line-height: 1.2; color: var(--cd-tela-2); }
    .troca strong { color: var(--cd-projetor); font-family: var(--cd-fonte-display); font-weight: 800; font-size: 4.6cqw; }
    .nome { font-family: var(--cd-fonte-display); font-weight: 800; font-size: 5.6cqw; letter-spacing: -0.03em; line-height: 1.05; margin-top: .8cqw; }
    /* Nome em uma ou duas linhas: reserva as duas para as barras ficarem na mesma altura. */
    .lado .nome { min-height: 2.1em; display: flex; align-items: flex-end; }
    .lado .valor { font-family: var(--cd-fonte-display); font-weight: 800; font-size: 7cqw; line-height: 1.1; letter-spacing: -0.03em; color: var(--cd-projetor); font-variant-numeric: tabular-nums; }
    .lado .barra { display: block; height: 1.6cqw; margin-top: 1.4cqw; border-radius: 0 .8cqw .8cqw 0; }
    .rodape-texto { margin-top: auto; }
    .franquia { list-style: none; margin: 3cqw 0 0; padding: 0; display: flex; flex-direction: column; gap: 3cqw; }
    .franquia li { display: grid; grid-template-columns: 1fr auto; row-gap: 1.4cqw; align-items: baseline; }
    .franquia .nome { font-family: var(--cd-fonte-display); font-weight: 800; font-size: 5.4cqw; letter-spacing: -0.03em; }
    .franquia .nome small { display: block; font-family: var(--cd-fonte-texto); font-weight: 400; font-size: 3.2cqw; letter-spacing: 0; color: var(--cd-tela-3); margin-top: .6cqw; }
    .franquia .valor { font-family: var(--cd-fonte-display); font-weight: 800; font-size: 6.4cqw; font-variant-numeric: tabular-nums; }
    .franquia .trilho { grid-column: 1 / -1; display: block; }
    .franquia .barra { display: block; height: 3cqw; border-radius: 0 1cqw 1cqw 0; background: var(--cd-dado-neutro); }
    .franquia li.atual .barra { background: var(--cd-dado-ambar); }
    .franquia li.atual .valor, .franquia li.atual .nome { color: var(--cd-projetor); }

    /* 3 */
    .ranking { list-style: none; margin: 1cqw 0 0; padding: 0; flex: 1; display: flex; flex-direction: column; justify-content: space-between; }
    .ranking li { display: grid; grid-template-columns: 6cqw 10cqw 1fr auto; column-gap: 2.6cqw; row-gap: .8cqw; align-items: center; line-height: 1.2; }
    .pos { grid-row: span 3; font-family: var(--cd-fonte-display); font-weight: 800; font-size: 7.4cqw; color: var(--cd-projetor); }
    .mini { grid-row: span 3; width: 10cqw; border-radius: 1cqw; }
    .titulo { font-family: var(--cd-fonte-display); font-weight: 700; font-size: 4.6cqw; letter-spacing: -0.02em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    /* Título comprido (As Dez Vantagens…, BTS) em duas linhas, sem reticências. */
    .titulo.longo { font-size: 3.6cqw; white-space: normal; line-height: 1.1; }
    .ranking .valor { font-family: var(--cd-fonte-display); font-weight: 700; font-size: 4.6cqw; font-variant-numeric: tabular-nums; }
    .ranking .barra { grid-column: 3 / 5; height: 2cqw; border-radius: 0 .8cqw .8cqw 0; }
    .detalhe { grid-column: 3 / 5; font-size: 3cqw; color: var(--cd-tela-2); }
    .detalhe strong { color: var(--cd-tela); font-weight: 600; }
    .ponto { display: inline-block; width: 2cqw; height: 2cqw; border-radius: 50%; margin-right: 1.2cqw; vertical-align: -.1cqw; }

    /* 4 */
    .mudancas { list-style: none; padding: 0; margin: 1cqw 0 0; flex: 1; display: flex; flex-direction: column; justify-content: space-between; gap: 2.4cqw; }
    .mudancas li { display: grid; grid-template-columns: auto 1fr; gap: 4cqw; align-items: center; padding: 2.4cqw; border-radius: 3cqw;
                   background: var(--cd-poltrona); border: .3cqw solid var(--cd-linha); }
    .medio { width: 13cqw; }
    .dupla { display: flex; }
    .dupla .medio { width: 11cqw; }
    .dupla .medio + .medio { margin-left: -4cqw; transform: rotate(5deg); }
    .dupla .medio:first-child { transform: rotate(-4deg); }
    .mudancas strong { display: block; font-family: var(--cd-fonte-display); font-weight: 800; font-size: 6.4cqw; letter-spacing: -0.03em; line-height: 1.05; color: var(--cd-projetor); }
    .mudancas span:not(.queda):not(.dupla) { display: block; margin-top: 1.2cqw; font-size: 3.6cqw; line-height: 1.35; color: var(--cd-tela-2); }
    .mudancas span span { display: inline !important; margin: 0 !important; }

    /* 5 */
    .numero.total { font-size: 13cqw; }
    .contexto { margin-top: 3cqw; }
    .fatos { list-style: none; padding: 0; margin: auto 0 0; display: flex; flex-direction: column; gap: 2cqw; }
    .fatos li { display: grid; grid-template-columns: 22cqw 1fr; align-items: center; gap: 2cqw; padding: 2.2cqw 3.6cqw; line-height: 1.3; border-radius: 3cqw; background: var(--cd-poltrona); border: .3cqw solid var(--cd-linha); }
    .fatos strong { font-family: var(--cd-fonte-display); font-weight: 800; font-size: 7cqw; letter-spacing: -0.03em; line-height: 1; color: var(--cd-projetor); font-variant-numeric: tabular-nums; }
    .fatos span { font-size: 3.6cqw; color: var(--cd-tela-2); }

    /* 6 */
    .leque { flex: 1; position: relative; display: flex; justify-content: center; align-items: center; margin-bottom: 5cqw; }
    .leque img { position: absolute; width: 24cqw; transform: translateX(calc(var(--i) * 13.5cqw)) translateY(calc(var(--i) * var(--i) * 1.2cqw)) rotate(calc(var(--i) * 6deg)); }
    .leque img:nth-child(1) { z-index: 1; } .leque img:nth-child(2) { z-index: 2; } .leque img:nth-child(3) { z-index: 3; }
    .leque img:nth-child(4) { z-index: 2; } .leque img:nth-child(5) { z-index: 1; }
    .pergunta { font-family: var(--cd-fonte-display); font-weight: 800; font-size: 8cqw; letter-spacing: -0.035em; line-height: 1; }
    .chamada { margin-top: 2.4cqw; }
    .chamada strong { color: var(--cd-tela); }

    .filme.longo { font-size: 6.4cqw; }
    .saga { gap: 1.2cqw; }
    .mudancas strong { font-size: 5.8cqw; }
    .mudancas span:not(.queda):not(.dupla) { font-size: 3.4cqw; }
    .saga li { row-gap: .8cqw; }
    .saga .nome { font-size: 4.4cqw; }
    .saga .nome small { display: inline; margin-left: 1.4cqw; font-size: 3cqw; }
    .saga .valor { font-size: 5cqw; }
    .saga .barra { height: 2.2cqw; }
  `,
})
export class SlidesTop5Semana1119 {
  /** Query param ?exportar (vinculado pelo router): slides em tamanho real para o PNG. */
  readonly exportar = input<string>();

  protected readonly semana = semana;
  protected readonly primeiro = semana.top5[0];
  protected readonly segundo = semana.top5[1];
  protected readonly terceiro = semana.top5[2];
  protected readonly atual = semana.saga[semana.saga.length - 1];
  protected readonly fatiaPrimeiro = Math.round((semana.top5[0].publico / semana.publico) * 100);
  protected readonly vezesCantiga = (Math.round((semana.top5[0].publico / semana.cantigaSemana) * 10) / 10).toLocaleString('pt-BR');
  protected readonly formatar = formatar;
  protected readonly cor = corOrigem;
  protected readonly origem = rotuloOrigem;
  protected readonly duasCasas = duasCasas;
  protected readonly Math = Math;
  protected readonly umaCasaMi = (n: number) => (Math.round(n / 1e5) / 10).toLocaleString('pt-BR', { minimumFractionDigits: 1 });
  /** Os dois lados com dia e mês (19/11 a 25/11). */
  protected readonly periodo = `${formatar.diaMes(semana.inicio)} a ${formatar.diaMes(semana.fim)}`;
  protected readonly variacaoSemana = pct(semana.publico - semana.publicoAnterior, semana.publicoAnterior);
  protected readonly fatiaTop5 = pct(semana.top5.reduce((t, i) => t + i.publico, 0), semana.publico);
  /** Pôster grande o bastante para o PNG de 1080 px (o w342 do site ficaria borrado). */
  protected readonly poster = (caminho: string) => urlPoster(caminho, 'w780');
}
