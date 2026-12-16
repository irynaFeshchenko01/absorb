const { externalSchematic } = require('@angular-devkit/schematics');

exports.default = (options) =>
  externalSchematic('@schematics/angular', 'component', {
    ...options,
    name: options.name.endsWith('-custom') ? options.name : `${options.name}-custom`,
    type: 'component',
    addTypeToClassName: true,
  });
