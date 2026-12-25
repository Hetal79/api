import { SetMetadata } from "@nestjs/common";

export const ROLES_KEYS ='roles';

export const Roles = (...roles:string[])=>{
    return SetMetadata(ROLES_KEYS,roles)
}
