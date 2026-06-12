import path from 'node:path';

function getUniqueFilters(filenames, prefix) {
  const filters = filenames
    .map((file) => {
      const relativePath = path
        .relative(process.cwd(), file)
        .replace(/\\/g, '/');
      const match = relativePath.match(new RegExp(`^${prefix}/([^/]+)`));
      return match ? match[1] : null;
    })
    .filter(Boolean);

  return [...new Set(filters)];
}

function getFilesForFilter(filenames, prefix, filter) {
  return filenames
    .filter((file) =>
      path
        .relative(process.cwd(), file)
        .replace(/\\/g, '/')
        .startsWith(`${prefix}/${filter}/`),
    )
    .join(' ');
}

export default {
  '**/apps/*/**/*.{js,jsx,ts,tsx,cjs,mjs,json,css,md}': (filenames) => {
    const uniqueFilters = getUniqueFilters(filenames, 'apps');
    return uniqueFilters.flatMap((filter) => [
      `turbo run precommit:format --filter=${filter} -- ${getFilesForFilter(filenames, 'apps', filter)}`,
      `turbo run lint --filter=${filter}`,
      `turbo run check-types --filter=${filter}`,
    ]);
  },

  '**/packages/*/**/*.{js,jsx,ts,tsx,cjs,mjs,json,css,md}': (filenames) => {
    const uniqueFilters = getUniqueFilters(filenames, 'packages');
    return uniqueFilters.flatMap((filter) => [
      `turbo run precommit:format --filter=@packages/${filter} -- ${getFilesForFilter(filenames, 'packages', filter)}`,
      `turbo run lint --filter=@packages/${filter}`,
      `turbo run check-types --filter=@packages/${filter}`,
    ]);
  },
};
