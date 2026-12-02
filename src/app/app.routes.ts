import { Routes } from '@angular/router';
import { HomeLore } from './pages/home-lore/menu-lore';
import { Midias } from './pages/midias/midias';
import { EdicaoArquivos } from './pages/crud-arquivos/edicao-arquivos';
import { Relatorio } from './pages/relatorio/relatorio';

export const routes: Routes = [
  { path: '', redirectTo: 'lore', pathMatch: 'full' },
  { path: 'lore', component: HomeLore },
  { path: 'midias', component: Midias },
  { path: 'arquivos', component: EdicaoArquivos },
  { path: 'relatorio', component: Relatorio },
  { path: '**', redirectTo: 'lore' },
];
