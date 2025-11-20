// pathUtils.js
import path from 'path';

// Get file extension
export const getFileExtension = (filePath) => path.extname(filePath);

// Join multiple path segments
export const joinPathSegments = (...segments) => path.join(...segments);

// Get absolute path
export const getAbsolutePath = (filePath) => path.resolve(filePath);

// Parse path details
export const getPathDetails = (filePath) => {
  const { dir, base, name, ext } = path.parse(filePath);
  return { dir, base, name, ext };
};
