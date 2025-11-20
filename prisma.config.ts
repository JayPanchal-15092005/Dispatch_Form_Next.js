import 'dotenv/config'; // Import dotenv to load environment variables
import { defineConfig, env } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: env('DATABASE_URL'), // The CLI (including migrate) will use this URL
    // If you need a separate URL for a shadow database, you can add it here:
    // shadowDatabaseUrl: env('SHADOW_DATABASE_URL'),
  },
});