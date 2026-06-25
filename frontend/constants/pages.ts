import StovePage from '../components/StovePage';
import FridgePage  from '../components/FridgePage';

export const pages = [
  {id: '0', component: FridgePage},
  {id: '1', component: StovePage}
];

export const pageLoop = [pages[1], ...pages, pages[0]];