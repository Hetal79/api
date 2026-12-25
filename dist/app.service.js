var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
let AppService = class AppService {
    configService;
    constructor(configService) {
        this.configService = configService;
        this.getAppConfig();
    }
    getHello() {
        return 'Hello World!';
    }
    getAppConfig() {
        const postgress_host = this.configService.get('DB_HOST');
        const postgress_port = Number(this.configService.get('PORT'));
        const postgress_user = this.configService.get('DB_USERNAME');
        const postgress_password = this.configService.get('DB_PASSWORD');
        const postgress_db = this.configService.get('DB_DATABASE');
        const postgress_mongo_url = this.configService.get('MONGO_URI');
        const environment = this.configService.get('NODE_ENV');
        console.log('portt', postgress_port, environment);
        return { postgress_host, postgress_db, postgress_user, postgress_password, postgress_mongo_url };
    }
};
AppService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [ConfigService])
], AppService);
export { AppService };
//# sourceMappingURL=app.service.js.map