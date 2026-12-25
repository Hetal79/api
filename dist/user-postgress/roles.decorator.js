import { SetMetadata } from "@nestjs/common";
export const ROLES_KEYS = 'roles';
export const Roles = (...roles) => {
    return SetMetadata(ROLES_KEYS, roles);
};
//# sourceMappingURL=roles.decorator.js.map