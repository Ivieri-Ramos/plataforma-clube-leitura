import { defineConfig } from 'orval';

export default defineConfig({
  api: {
    input: {
      target: './openapi.json',
    },
    output: {
      mode: 'tags-split',
      target: 'src/app/core/api/generated',
      schemas: 'src/app/core/api/model',
      client: 'angular',
      clean: true,
      prettier: true,
      baseUrl: '',
      override: {
        angular: {
          provideIn: 'root',
          retrievalClient: 'httpClient',
        },
      },
    },
  },
});
