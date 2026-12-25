import { AppService } from './app.service.js';
export declare class AppController {
    private readonly appService;
    constructor(appService: AppService);
    getHello(): string;
    getConfig(): {
        postgress_host: string | undefined;
        postgress_db: string | undefined;
        postgress_user: string | undefined;
        postgress_password: string | undefined;
        postgress_mongo_url: string | undefined;
    };
}
