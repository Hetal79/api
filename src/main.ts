// import { NestFactory } from '@nestjs/core';
// import { AppModule, ObserveInstrument } from './app.module.js';

// async function bootstrap() {
//   const app = await NestFactory.create(AppModule, {
//     instrument: ObserveInstrument,
//   });
//   await app.listen(process.env.PORT ?? 3000);
// }
// await bootstrap();
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { HttpExceptionFilter } from './learning/common/filter/http-exception/http-exception.filter.js';
import { AuthGuard } from './learning/guard/auth/auth.guard.js';
import { LoginInterceptor } from './learning/interceptor/login/login.interceptor.js';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule,{
    instrument: ObserveInstrument,
  });

  app.setGlobalPrefix('api');

  app.enableCors({
    origin: 'http://localhost:4200',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  });

  // app.useGlobalFilters(new HttpExceptionFilter);
  // app.useGlobalGuards(new AuthGuard()); // Apply the AuthGuard globally
  // app.useGlobalInterceptors(new LoginInterceptor()); // Apply the LoginInterceptor globally
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}

void bootstrap();

// - setGlobalPrefix: Adds /api to your API routes.
// - enableCors: Allows your Angular application to communicate with NestJS.
// - ValidationPipe: Validates incoming request data.
// - whitelist: Removes properties without validation decorators.
// - forbidNonWhitelisted: Rejects unexpected properties.
// - transform: Converts incoming values to expected DTO types where applicable.