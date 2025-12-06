// src/items/items.controller.ts
import { Controller, Post, Body, Get, UseGuards } from '@nestjs/common';
import { ItemsService } from './items.service';

@Controller('items')
export class ItemsController {
  constructor(private readonly items: ItemsService) {}

  @Post()
  create(@Body() body: { title: string; description: string }) {
    return this.items.create(body.title, body.description);
  }

  @Get()
  findAll() {
    return this.items.findAll();
  }
}
