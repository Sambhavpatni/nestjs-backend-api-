// src/app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ItemsModule } from './items/items.module';
import { dataSource } from './config/data-source';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    // forward the DataSource options to TypeOrmModule
    TypeOrmModule.forRoot(dataSource.options as any),
    AuthModule,
    UsersModule,
    ItemsModule,
  ],
})
export class AppModule {}
