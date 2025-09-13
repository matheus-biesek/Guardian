import { Module } from '@nestjs/common';
import { SqliteUsersRepository } from './repository/sqlite-users.repository';
import { PostgreSqlRepository } from './repository/postgres-users.repository';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';

@Module({
  imports: [],
  controllers: [UsersController],
  providers: [
    UsersService,
    {
      provide: 'IUsersRepository',
      useFactory: () => {
        if (process.env.NODE_ENV === 'production') {
          return new PostgreSqlRepository();
        }
        return new SqliteUsersRepository();
      },
    },
  ],
  exports: [UsersService],
})
export class UsersModule {}
