import { Test, TestingModule } from '@nestjs/testing';
import { PositionsController } from './positions.controller';
import { PositionsService } from './positions.service';

/**
 * Why unit tests at controller level:
 * - Verifies routing layer correctly delegates to the service (separation of concerns).
 * - Keeps tests fast by mocking database/service behavior.
 */
describe('PositionsController', () => {
  let controller: PositionsController;
  let service: jest.Mocked<PositionsService>;

  const serviceMock: Partial<jest.Mocked<PositionsService>> = {
    create: jest.fn(),
    findAllFlat: jest.fn(),
    findTree: jest.fn(),
    findOne: jest.fn(),
    findChildren: jest.fn(),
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

  it('delegates findChildren to service', async () => {
    service.findChildren.mockResolvedValueOnce([{ id: '2', name: 'CTO' }] as any);
    await expect(controller.findChildren('1')).resolves.toEqual([{ id: '2', name: 'CTO' }]);
    expect(service.findChildren).toHaveBeenCalledWith('1');
  });
});

