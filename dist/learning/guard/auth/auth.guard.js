var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable, UnauthorizedException } from '@nestjs/common';
let AuthGuard = class AuthGuard {
    canActivate(context) {
        console.log('AuthGuard: Checking authentication...');
        const request = context.switchToHttp().getRequest();
        console.log(`Request... ${request.method} ${request.originalUrl}`);
        const header = request.headers['x-auth-token'];
        if (!header) {
            console.log('AuthGuard: No authorization header found.');
            throw new UnauthorizedException('No authorization header found.');
        }
        console.log('AuthGuard: Authorization header found.');
        return true;
    }
};
AuthGuard = __decorate([
    Injectable()
], AuthGuard);
export { AuthGuard };
//# sourceMappingURL=auth.guard.js.map