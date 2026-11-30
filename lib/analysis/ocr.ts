import { createWorker } from 'tesseract.js';
import path from 'node:path';

export async function extractImageWithOcr(buffer: Buffer): Promise<string> {
  const worker = await createWorker('eng', 1, {
    workerPath: path.join(process.cwd(), 'node_modules', 'tesseract.js', 'src', 'worker-script', 'node', 'index.js'),
    langPath: path.join(process.cwd(), 'data', 'ocr'),
    gzip: false,
    cacheMethod: 'none',
  });
  try {
    const result = await worker.recognize(buffer);
    return result.data.text.trim();
  } finally {
    await worker.terminate();
  }
}
