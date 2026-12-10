export interface CircuitDetail {
  resumo?: string;
  voltas?: number;
  destino?: string;
  historia?: { titulo: string; texto: string }[];
  curvas?: string[];
  momentos?: { ano: number; tipo: string; titulo: string; texto: string }[];
}
