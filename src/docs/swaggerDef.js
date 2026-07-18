const { version } = require('../../package.json');
const config = require('../config/config');

const swaggerDef = {
  openapi: '3.0.0',
  info: {
    title: 'My REST API documentation',
    version,
    license: {
      name: 'MIT',
      url: 'https://github.com/Deadshot690/node-express-boilerplate.git/blob/master/LICENSE',
    },
  },
  servers: [
    {
      url: `http://localhost:${config.port}/v1`,
    },
  ],
};

module.exports = swaggerDef;
