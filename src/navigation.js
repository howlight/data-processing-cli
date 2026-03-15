import path from 'path';
import fs from 'fs/promises';

export function up(state) {
  const parentDir = path.dirname(state.currentDir);

  if (parentDir === state.currentDir) {
    return;
  }

  state.currentDir = parentDir;
}

export async function cd(state, targetPath) {
  const newPath = path.resolve(state.currentDir, targetPath);

  const stats = await fs.stat(newPath);

  if (!stats.isDirectory()) {
    throw new Error('Not a directory');
  }

  state.currentDir = newPath;
}

export async function ls(state) {
  const entries = await fs.readdir(state.currentDir, {
    withFileTypes: true
  });

  const folders = [];
  const files = [];

  for (const entry of entries) {
    if (entry.isDirectory()) {
      folders.push(entry.name);
    } else {
      files.push(entry.name);
    }
  }

  folders.sort();
  files.sort();

  for (const folder of folders) {
    console.log(`${folder}    [folder]`);
  }

  for (const file of files) {
    console.log(`${file}    [file]`);
  }
}