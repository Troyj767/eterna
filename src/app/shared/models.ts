export interface Evento {
  id: number;
  titulo: string;
  sub: string;
  estado: string;
  clase: 'ok' | 'warn' | 'acc' | 'gray';
  icono: string;
}
