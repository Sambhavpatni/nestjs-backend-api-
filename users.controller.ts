// src/users/users.controller.ts
import { Controller, Post, Body, Get } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Post()
  create(@Body() body: { username: string; password: string }) {
    return this.users.create(body.username, body.password);
  }

  @Get()
  findAll() {
    return this.users.findAll();
  }
}
