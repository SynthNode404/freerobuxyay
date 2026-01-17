export enum AppView {
  LOCKED = 'LOCKED',
  REVEAL = 'REVEAL'
}

export interface TerminalLine {
  id: number;
  text: string;
  type: 'info' | 'error' | 'warning' | 'success';
}