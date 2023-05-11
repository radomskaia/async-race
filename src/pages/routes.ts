import { Home } from '@/pages/home/home';
import { NotFound } from '@/pages/not-found';
import { Winners } from '@/pages/winners/winners';
import type { ComponentConstructor } from '@/types/router-type';
import { PAGE_PATH } from '@/constants/constants';

export const appRoutes = new Map<string, ComponentConstructor>([
  [PAGE_PATH.HOME, Home],
  [PAGE_PATH.NOT_FOUND, NotFound],
  [PAGE_PATH.WINNERS, Winners],
]);
