const { posix } = require('node:path');
const { externalSchematic } = require('@angular-devkit/schematics');

exports.default = (options) => {
  const destination = posix.join('/', options.path ?? 'src/app', options.name);
  const shared = destination.startsWith('/src/app/shared/components/');
  const base = options.name.replace(/-custom$/, '');

  return externalSchematic('@schematics/angular', 'component', {
    ...options,
    name: shared ? base : `${base}-custom`,
    type: 'component',
    addTypeToClassName: true,
  });
};
