import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';
import express from 'express';
import { httpServerHandler } from 'cloudflare:node';
import { AppModule } from './app.module';
import { setEnv, AppEnv } from './env';

const expressApp = express();
const adapter = new ExpressAdapter(expressApp);

expressApp.listen(3000);
const handler = httpServerHandler({ port: 3000 }) as {
  fetch(request: Request, env: unknown, ctx: ExecutionContext): Promise<Response>;
};

let initPromise: Promise<void> | undefined;

async function bootstrap(): Promise<void> {
  if (!initPromise) {
    initPromise = (async () => {
      const app = await NestFactory.create(AppModule, adapter, {
        logger: ['error', 'warn'],
      });

      app.useGlobalPipes(
        new ValidationPipe({
          whitelist: true,
          forbidNonWhitelisted: true,
          transform: true,
        }),
      );

      const config = new DocumentBuilder()
        .setTitle('NestJS Cloudflare Workers Simple CRUD')
        .setDescription('Simple CRUD microservice API documentation with Scalar')
        .setVersion('1.0')
        .build();

      const document = SwaggerModule.createDocument(app, config);

      expressApp.use(
        '/reference',
        apiReference({
          spec: {
            content: document,
          },
        }),
      );

      app.enableCors();
      await app.init();
    })();
  }
  return initPromise;
}

export default {
  async fetch(request: Request, env: AppEnv, ctx: ExecutionContext): Promise<Response> {
    setEnv(env);
    await bootstrap();
    return handler.fetch(request, env, ctx);
  },
};
