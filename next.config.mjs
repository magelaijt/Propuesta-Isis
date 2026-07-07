import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fija la raíz al directorio del proyecto (evita el warning por otros lockfiles del sistema).
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
