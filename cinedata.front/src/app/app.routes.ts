import { Route, Routes } from '@angular/router';
import { ambiente } from '../environments/ambiente';
import { granularidades } from './shared/periodo';

const painel = () => import('./features/painel/painel').then(m => m.Painel);
const mapa = () => import('./features/mapa/mapa').then(m => m.Mapa);

/** /mes (último mês completo) e /mes/2026-09: a granularidade vai para o input `periodo` pelo `data` da rota. */
const paginasDePeriodo: Route[] = granularidades.flatMap(({ valor }) => [
  { path: valor, data: { periodo: valor }, loadComponent: painel },
  { path: `${valor}/:chave`, data: { periodo: valor }, loadComponent: painel },
]);

/** O mesmo para o mapa: /mapa (semana), /mapa/mes, /mapa/mes/2026-09; estado e métrica na query (?uf=SP&ver=dublado). */
const paginasDoMapa: Route[] = [
  { path: 'mapa', title: 'Mapa do cinema · CineData', loadComponent: mapa },
  ...granularidades.flatMap(({ valor }) => [
    { path: `mapa/${valor}`, data: { periodo: valor }, loadComponent: mapa },
    { path: `mapa/${valor}/:chave`, data: { periodo: valor }, loadComponent: mapa },
  ]),
];

/** Ferramentas internas de conteúdo (posts, identidade visual): só no desenvolvimento, fora do site publicado. */
const marca: Routes = [
  { path: 'marca/apresentacao', title: 'CineData · carrossel de apresentação', loadComponent: () => import('./features/marca/slides-apresentacao').then(m => m.SlidesApresentacao) },
  { path: 'marca/mes-2026-10', title: 'CineData · Outubro de 2026 em números', loadComponent: () => import('./features/marca/slides-mes-2026-10').then(m => m.SlidesMes202610) },
  { path: 'marca/noticia-pattinson-007', title: 'CineData · Notícia: Pattinson é o novo 007', loadComponent: () => import('./features/marca/slides-noticia-pattinson-007').then(m => m.SlidesNoticiaPattinson007) },
  { path: 'marca/top5-2026-11-19', title: 'CineData · Top 5 de 19 a 25/11', loadComponent: () => import('./features/marca/slides-top5-2026-11-19').then(m => m.SlidesTop5Semana1119) },
  { path: 'marca/top5-2026-11-12', title: 'CineData · Top 5 de 12 a 18/11', loadComponent: () => import('./features/marca/slides-top5-2026-11-12').then(m => m.SlidesTop5Semana1112) },
  { path: 'marca/top5-2026-11-05', title: 'CineData · Top 5 de 05 a 11/11', loadComponent: () => import('./features/marca/slides-top5-2026-11-05').then(m => m.SlidesTop5Semana1105) },
  { path: 'marca/top5-2026-10-29', title: 'CineData · Top 5 de 29/10 a 04/11', loadComponent: () => import('./features/marca/slides-top5-2026-10-29').then(m => m.SlidesTop5Semana1029) },
  { path: 'marca/top5-2026-10-22', title: 'CineData · Top 5 de 22 a 28/10', loadComponent: () => import('./features/marca/slides-top5-2026-10-22').then(m => m.SlidesTop5Semana1022) },
  { path: 'marca/top5-2026-10-15', title: 'CineData · Top 5 de 15 a 21/10', loadComponent: () => import('./features/marca/slides-top5-2026-10-15').then(m => m.SlidesTop5Semana1015) },
  { path: 'marca/top5-2026-10-08', title: 'CineData · Top 5 de 08 a 14/10', loadComponent: () => import('./features/marca/slides-top5').then(m => m.SlidesTop5) },
  { path: 'marca/como-medimos', title: 'CineData · como medimos', loadComponent: () => import('./features/marca/slides-como-medimos').then(m => m.SlidesComoMedimos) },
  { path: 'marca/aniversario-la-la-land', title: 'CineData · 10 anos: La La Land', loadComponent: () => import('./features/marca/slides-aniversario-la-la-land').then(m => m.SlidesAniversarioLaLaLand) },
  { path: 'marca/aniversario-doutor-estranho', title: 'CineData · 10 anos: Doutor Estranho', loadComponent: () => import('./features/marca/slides-aniversario-doutor-estranho').then(m => m.SlidesAniversarioDoutorEstranho) },
  { path: 'marca/festival-se-a-mare', title: 'CineData · No festival: Se a Maré Te Trouxe, Fica', loadComponent: () => import('./features/marca/slides-festival-se-a-mare').then(m => m.SlidesFestivalSeAMare) },
  { path: 'marca/acompanhamento-feito-pipa-2', title: 'CineData · Acompanhamento: Feito Pipa · estreia', loadComponent: () => import('./features/marca/slides-acompanhamento-feito-pipa-2').then(m => m.SlidesAcompanhamentoFeitoPipa2) },
  { path: 'marca/acompanhamento-feito-pipa-1', title: 'CineData · Acompanhamento: Feito Pipa · semana 1', loadComponent: () => import('./features/marca/slides-acompanhamento-feito-pipa-1').then(m => m.SlidesAcompanhamentoFeitoPipa1) },
  { path: 'marca/noticia-minha-melhor-amiga', title: 'CineData · Notícia: Minha Melhor Amiga', loadComponent: () => import('./features/marca/slides-noticia-minha-melhor-amiga').then(m => m.SlidesNoticiaMinhaMelhorAmiga) },
  { path: 'marca/noticia-farofeiros-3', title: 'CineData · Notícia: Os Farofeiros 3', loadComponent: () => import('./features/marca/slides-noticia-farofeiros-3').then(m => m.SlidesNoticiaFarofeiros3) },
  { path: 'marca/noticia-patrick-stewart', title: 'CineData · Notícia: Patrick Stewart', loadComponent: () => import('./features/marca/slides-noticia-patrick-stewart').then(m => m.SlidesNoticiaPatrickStewart) },
  { path: 'marca/noticia-feito-pipa', title: 'CineData · Notícia: Feito Pipa', loadComponent: () => import('./features/marca/slides-noticia-feito-pipa').then(m => m.SlidesNoticiaFeitoPipa) },
  { path: 'marca/semestre-2026-top10', title: 'CineData · top 10 do 1º semestre de 2026', loadComponent: () => import('./features/marca/slides-semestre-2026').then(m => m.SlidesSemestre2026) },
  { path: 'marca/dia-cinema-brasileiro-2026', title: 'CineData · Dia do Cinema Brasileiro', loadComponent: () => import('./features/marca/slides-dia-cinema-brasileiro').then(m => m.SlidesDiaCinemaBrasileiro) },
  { path: 'marca/cena/:slug', title: 'CineData · Cena', loadComponent: () => import('./features/marca/slides-cena').then(m => m.SlidesCena) },
  { path: 'marca/halloween-terror-top10', title: 'CineData · top 10 do terror', loadComponent: () => import('./features/marca/slides-halloween').then(m => m.SlidesHalloween) },
  { path: 'marca/trend-filme-nacional-favorito', title: 'CineData · Esse é o meu filme nacional favorito', loadComponent: () => import('./features/marca/slides-trend-filme-nacional-favorito').then(m => m.SlidesTrendFilmeNacionalFavorito) },
  { path: 'marca/story', title: 'CineData · stories de matéria', loadComponent: () => import('./features/marca/story-materia').then(m => m.StoryMateria) },
  { path: 'marca/story/:slug', title: 'CineData · story de matéria', loadComponent: () => import('./features/marca/story-materia').then(m => m.StoryMateria) },
  { path: 'marca', title: 'CineData · identidade visual', loadComponent: () => import('./features/marca/marca').then(m => m.Marca) },
];

export const routes: Routes = [
  { path: '', title: 'CineData · o cinema brasileiro em números', loadComponent: painel },
  ...paginasDePeriodo,
  ...paginasDoMapa,
  { path: 'obras/:codigo', title: 'CineData · obra', loadComponent: () => import('./features/obra/obra').then(m => m.Obra) },
  { path: 'materias', title: 'Notícias · CineData', loadComponent: () => import('./features/materia/materias').then(m => m.Materias) },
  { path: 'materias/:slug', title: 'CineData · matéria', loadComponent: () => import('./features/materia/materia').then(m => m.Materia) },
  { path: 'sobre', title: 'Como medimos · CineData', loadComponent: () => import('./features/sobre/sobre').then(m => m.Sobre) },
  ...(ambiente.fonte === 'api' ? marca : []),
  { path: '**', title: 'Página não encontrada · CineData', loadComponent: () => import('./features/sobre/nao-encontrada').then(m => m.NaoEncontrada) },
];
