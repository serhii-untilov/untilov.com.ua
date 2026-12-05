import { promises as fs } from 'fs';

const NODE_ENV = process.env.NODE_ENV ?? 'development'

let cv: any | undefined;

export async function getCV(): Promise<any> {
    if (!cv || process.env.NODE_ENV === 'development') {
        const file = await fs.readFile(process.cwd() + '/data/cv.json', 'utf8');
        cv = JSON.parse(file);
    }
    return cv;
}
