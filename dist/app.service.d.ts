import { ConfigService } from '@nestjs/config';
export declare class AppService {
    private configService;
    constructor(configService: ConfigService);
    getHello(): string;
    getAppConfig(): {
        postgress_host: string | undefined;
        postgress_db: string | undefined;
        postgress_user: string | undefined;
        postgress_password: string | undefined;
        postgress_mongo_url: string | undefined;
    };
}
