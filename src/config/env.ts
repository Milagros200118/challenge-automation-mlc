import path from 'path';
import dotenv from 'dotenv';

const testEnv = (process.env.TEST_ENV ?? 'qa').toLowerCase();
const envFile = path.resolve(process.cwd(), `.env.${testEnv}`);

dotenv.config({ path: envFile });

if (!process.env.SECRET_KEY) {
  throw new Error(`No se encontró SECRET_KEY en ${envFile}`);
}

export const env = {
  testEnv,
  secretKey: process.env.SECRET_KEY,
  dataFile: path.resolve(process.cwd(), 'data', 'Datos-pruebas.xlsx'),
  imagesDir: path.resolve(process.cwd(), 'images'),
};