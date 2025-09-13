import { Injectable, Inject } from '@nestjs/common';
import type { IUsersRepository } from './interfaces/iusers.repository';

@Injectable()
export class UsersService {
    
    constructor(
        @Inject('IUsersRepository')
        private readonly iusersRepository: IUsersRepository,
    ) {}
}
