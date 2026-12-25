import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LoginInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    console.log('LoginInterceptor: Intercepting request...');
    const request = context.switchToHttp().getRequest();
    console.log(`Request... ${request.method} ${request.originalUrl}`);
    console.log(`Headers... ${JSON.stringify(request.headers)}`);
    console.log(`Body... ${JSON.stringify(request.body)}`);
    return next.handle().pipe(tap((data:any) => {
      console.log('LoginInterceptor: Response data:', data);
    }));
  }
}
