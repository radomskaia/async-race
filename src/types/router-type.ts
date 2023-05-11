import type { BaseComponent } from '@/components/base-component';

export type ComponentConstructor = new () => BaseComponent<'div'>;
export type Route = Map<string, ComponentConstructor>;
