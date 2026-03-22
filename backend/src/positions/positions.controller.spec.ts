import { Test, TestingModule } from '@nestjs/testing';
import { PositionsController } from './positions.controller';
import { PositionsService } from './positions.service';
import { PaginationDto } from './dto/create-position.dto';

/**
 * unit tests at controller level are included due to 
 * - Verifies routing layer correctly delegates to the service (separation of concerns).
 * - Keeps tests fast by mocking database/service behavior.
 */
describe('PositionsController', () => {
  let controller: PositionsController;
  let service: jest.Mocked<PositionsService>;

  const serviceMock: Partial<jest.Mocked<PositionsService>> = {
    create: jest.fn(),
    findRoots: jest.fn(),
    findParentSelectOptions: jest.fn(),
    findTree: jest.fn(),
    findOne: jest.fn(),
    findChildrenPaginated: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PositionsController],
      providers: [
        {
          provide: PositionsService,
          useValue: serviceMock,
        },
      ],
    }).compile();

    controller = module.get(PositionsController);
    service = module.get(PositionsService) as jest.Mocked<PositionsService>;
    jest.clearAllMocks();
  });

  it('delegates create to service', async () => {
    service.create.mockResolvedValueOnce({ id: '1' } as any);
    await expect(controller.create({ name: 'CEO' } as any)).resolves.toEqual({ id: '1' });
    expect(service.create).toHaveBeenCalledWith({ name: 'CEO' });
  });

  it('delegates findTree to service', async () => {
    service.findTree.mockResolvedValueOnce([{ id: '1', name: 'CEO' }] as any);
    await expect(controller.findTree()).resolves.toEqual([{ id: '1', name: 'CEO' }]);
  });

  it('delegates findParentOptions to service', async () => {
    service.findParentSelectOptions.mockResolvedValueOnce([
      { id: '1', name: 'CEO' },
      { id: '2', name: 'CTO' },
    ] as any);
    await expect(controller.findParentOptions()).resolves.toEqual([
      { id: '1', name: 'CEO' },
      { id: '2', name: 'CTO' },
    ]);
    expect(service.findParentSelectOptions).toHaveBeenCalled();
  });

  it('delegates findChildren to service', async () => {
    service.findChildrenPaginated.mockResolvedValueOnce({ data: [{ id: '2', name: 'CTO' }], meta: { totalItems: 1, itemCount: 1, itemsPerPage: 10, totalPages: 1, currentPage: 1 } } as any);
    await expect(controller.findChildren('1')).resolves.toEqual({ data: [{ id: '2', name: 'CTO' }], meta: { totalItems: 1, itemCount: 1, itemsPerPage: 10, totalPages: 1, currentPage: 1 } });
    expect(service.findChildrenPaginated).toHaveBeenCalledWith('1', expect.any(PaginationDto));
  });
});

