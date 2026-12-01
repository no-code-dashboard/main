
export function getKeysEndingWithPaths(obj, suffix = "xxx", path = "", result = []) {
  if (obj === null || typeof obj !== "object") return result;

  for (const [key, value] of Object.entries(obj)) {
    const currentPath = path ? `${path}.${key}` : key;
    if (key.endsWith(suffix)) {
      result.push({ path: currentPath, key, value });
    }
    if (value !== null && typeof value === "object") {
      getKeysEndingWithPaths(value, suffix, currentPath, result);
    }
  }
  return result;
}