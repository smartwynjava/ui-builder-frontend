export interface NgxDndEvent<T> {
  el: HTMLElement;
  source: HTMLElement;
  type: 'drag' | 'drop' | 'cancel' | 'remove' | 'out' | 'over';
  value: T;
  dropIndex?: number;
}
