import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    console.log('AuthGuard: Checking authentication...');
    const request = context.switchToHttp().getRequest();
    console.log(`Request... ${request.method} ${request.originalUrl}`);
    const header = request.headers['x-auth-token'];
    if (!header) {
      console.log('AuthGuard: No authorization header found.');
      throw new UnauthorizedException('No authorization header found.');
      // return false;
    }
    console.log('AuthGuard: Authorization header found.');
    return true;
  }
}
