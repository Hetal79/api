import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppService {
  constructor(private configService:ConfigService){
    
 this.getAppConfig()
  }
  getHello(): string {
    return 'Hello World!';
  }

  getAppConfig(){
    const postgress_host = this.configService.get<string>('DB_HOST')
    const postgress_port = Number(this.configService.get<string>('PORT'));
    const postgress_user = this.configService.get<string>('DB_USERNAME')
    const postgress_password = this.configService.get<string>('DB_PASSWORD')
    const postgress_db = this.configService.get<string>('DB_DATABASE')
    const postgress_mongo_url = this.configService.get<string>('MONGO_URI')
    const environment = this.configService.get<string>('NODE_ENV')
    // const environment = process.env.NODE_Env
    console.log('portt',postgress_port,environment)

    return {postgress_host,postgress_db,postgress_user, postgress_password,postgress_mongo_url}
  }
}

