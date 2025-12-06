import { Test, TestingModule } from '@nestjs/testing';
import { ItemsController } from '../src/items/items.controller';
import { ItemsService } from '../src/items/items.service';

describe('ItemsController', () => {
  let controller: ItemsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ItemsController],
      providers: [
        { provide: ItemsService, useValue: { findAll: () => [] } },
      ],
    }).compile();

    controller = module.get<ItemsController>(ItemsController);
  });

  it('should return empty list', async () => {
    expect(await controller.findAll()).toEqual([]);
  });
});
