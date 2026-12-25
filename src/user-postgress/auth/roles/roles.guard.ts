import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { ROLES_KEYS } from '../../roles.decorator.js';

type AuthenticatedRequest = Request & {
     user :{
        sub:number,
        email:string,
        role:string
    }
    
}

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector:Reflector){}
  canActivate(
    context: ExecutionContext,
  ): boolean{

    const requiredRoles = this.reflector.getAllAndMerge<string[]>(
      ROLES_KEYS,
      [context.getHandler(),context.getClass()]
    )

    if(!requiredRoles || requiredRoles.length == 0){
      return true
    }
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>()
    const user  = request.user
    if(!user){
      throw new ForbiddenException('You do not have permission to access it')
    }
    // return requiredRoles.some((role) => user?.role === role);
    if(!requiredRoles.includes(user.role))
    {
      throw new ForbiddenException('You does not have access')
    }
    return true
  }
}
