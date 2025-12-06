// src/items/items.service.ts
import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Item } from './item.entity';

@Injectable()
export class ItemsService {
  constructor(
    @InjectRepository(Item)
    private readonly repo: Repository<Item>,
  ) {}

  create(title: string, description: string) {
    const item = this.repo.create({ title, description });
    return this.repo.save(item);
  }

  findAll() {
    return this.repo.find();
  }
}
