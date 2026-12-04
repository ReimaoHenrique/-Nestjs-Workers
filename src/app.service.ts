import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello() {
    return {
      name: 'NestJS Cloudflare Workers Microservice',
      status: 'online',
      timestamp: new Date().toISOString(),
      docs: '/docs',
    };
  }
}
