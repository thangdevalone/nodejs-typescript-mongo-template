import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';
import path from 'path';
import { Express } from 'express';

export const setupSwagger = (app: Express): void => {
  const swaggerDocument = YAML.load(path.join(__dirname, '../../swagger.yaml'));

  app.use(
    '/docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerDocument, {
      customCss: '.swagger-ui .topbar { display: none }',
      customSiteTitle: 'Boarding House API Documentation',
    })
  );
};
