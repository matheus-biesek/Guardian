import { Injectable, Inject } from '@nestjs/common';
import type { UsersRepository } from './interfaces/users.repository';

@Injectable()
export class UsersService {
    
    constructor(
        @Inject('UsersRepository')
        private readonly usersRepository: UsersRepository,
    ) {}
}
