// src/users/users.service.ts
import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly repo: Repository<User>,
  ) {}

  async create(username: string, password: string) {
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    const user = this.repo.create({ username, password: hashed });
    const saved = await this.repo.save(user);

    // remove password field before returning
    const { password: _pw, ...rest } = saved;
    return rest;
  }

  async findByUsername(username: string) {
    return this.repo.findOne({ where: { username } });
  }

  async findAll() {
    return this.repo.find();
  }
}
