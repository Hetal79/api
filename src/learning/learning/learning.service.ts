import { Injectable } from '@nestjs/common';
import { CreateUserDto } from '../dto/create-user.dto.js';

@Injectable()

export class LearningService {
    data:any[] = ['Hetal','Haresh','Rutvik','Smit','Shreya']
    objectData:any[]= [{name:'Hetal',email:'abc@gmail.com'}]

    createUser(createUserDto:CreateUserDto){
        const newUser = {
            id:this.objectData.length+1,
            ...createUserDto
        }
        this.objectData.push(newUser);
        return {
            message:'User added happily',
            // data:newUser
        }
        
    }
    getAllData(){
        return this.objectData;
    }
    // getUser()
}
