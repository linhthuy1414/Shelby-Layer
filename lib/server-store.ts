import { promises as fs } from 'fs'
import path from 'path'

const dataDir = path.join(process.cwd(), 'data')

async function ensureDir() {
  await fs.mkdir(dataDir, { recursive: true })
}

export async function readJsonFile<T>(fileName: string, fallback: T): Promise<T> {
  await ensureDir()
  const filePath = path.join(dataDir, fileName)

  try {
    const raw = await fs.readFile(filePath, 'utf8')
    return JSON.parse(raw) as T
  } catch {
    await fs.writeFile(filePath, JSON.stringify(fallback, null, 2))
    return fallback
  }
}

export async function writeJsonFile<T>(fileName: string, data: T) {
  await ensureDir()
  const filePath = path.join(dataDir, fileName)
  await fs.writeFile(filePath, `${JSON.stringify(data, null, 2)}\n`, 'utf8')
}
