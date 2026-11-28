// NusaStat's router. The site is five pages on hash routes; each route
// renders one view into #app and flips window.__shotReady once the page is
// on screen, so a screenshot script knows when to capture.
//
//   #/              overview
//   #/population    population
//   #/economy       economy
//   #/people        people
//   #/provinces     provinces

import { economyPage, missing, nav, overview, peoplePage, populationPage, provincesPage } from './views.js';

const app = document.getElementById('app');
const headerNav = document.getElementById('nav');

const ROUTES = [
  { match: /^#\/$/, title: 'NusaStat — Indonesia in numbers', render: overview },
  { match: /^#\/population$/, title: 'Population | NusaStat', render: populationPage },
  { match: /^#\/economy$/, title: 'Economy | NusaStat', render: economyPage },
  { match: /^#\/people$/, title: 'People | NusaStat', render: peoplePage },
  { match: /^#\/provinces$/, title: 'Provinces | NusaStat', render: provincesPage },
];

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const route = ROUTES.find((r) => r.match.test(hash));
  document.title = route ? route.title : 'Not found | NusaStat';
  headerNav.innerHTML = nav(route ? hash : '#/');
  app.innerHTML = route ? route.render() : missing();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
