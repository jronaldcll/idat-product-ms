/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { registerAs } from '@nestjs/config';

const env = process.env.NODE_ENV || 'local';
const configsGlobal = {
  API_NAME: 'applications',
};

const configsEnviroment = {
  dev: {
    ...configsGlobal,
  },
  pre: {
    ...configsGlobal,
  },
  prod: {
    ...configsGlobal,
  },
};

export const isDeployed = (): boolean => ['dev', 'pre', 'prod'].includes(env);

export const configs = registerAs(
  'config',
  () => configsEnviroment[env === 'local' ? 'dev' : env],
);

export const configDBCredentials = registerAs('', () => {
  const config = process.env.VARS || '{}';
  const parseConfig = {};
  try {
    const configParse = JSON.parse(config);
    for (const key in configParse) {
      parseConfig[key] = configParse[key];
    }
  } catch (err) {
    console.error('Error al parsear VARS:', err.message);
  }
  return parseConfig;
});
