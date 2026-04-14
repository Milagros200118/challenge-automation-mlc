import xlsx from 'xlsx';
import { env } from '../config/env';

export type PokemonRow = {
  id: number;
  name: string;
  abilities: string[];
};

export function readPokemonRows(): PokemonRow[] {
  const workbook = xlsx.readFile(env.dataFile);
  const firstSheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[firstSheetName];

  const rows = xlsx.utils.sheet_to_json<Record<string, string | number>>(sheet);

  return rows.map((row, index) => {
    const id = Number(row.id);
    const name = String(row.name).trim().toLowerCase();
    const abilities = String(row.abilities ?? '')
      .split(',')
      .map((value) => value.trim().toLowerCase())
      .filter(Boolean)
      .sort();

    if (!id || !name) {
      throw new Error(`Fila inválida en Excel: ${index + 2}`);
    }

    return { id, name, abilities };
  });
}