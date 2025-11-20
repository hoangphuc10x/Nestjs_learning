import { Test, TestingModule } from '@nestjs/testing';
import { DepartmentService } from './department.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { DepartmentEntity } from './entities/department.entity';
import { UserEntity } from '../users/entities/users.entity';
import { UserDepartmentEntity } from './entities/user-department.entity';
import { NotFoundException } from '@nestjs/common';

describe('DepartmentService', () => {
  let service: DepartmentService;
  let deptRepo: any;
  let userRepo: any;
  let userDeptRepo: any;

  const mockDeptRepo = {
    find: jest.fn(),
    findOne: jest.fn(),
    findOneBy: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    delete: jest.fn(),
  };

  const mockUserRepo = {
    findOneBy: jest.fn(),
  };

  const mockUserDeptRepo = {
    create: jest.fn(),
    save: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DepartmentService,
        { provide: getRepositoryToken(DepartmentEntity), useValue: mockDeptRepo },
        { provide: getRepositoryToken(UserEntity), useValue: mockUserRepo },
        { provide: getRepositoryToken(UserDepartmentEntity), useValue: mockUserDeptRepo },
      ],
    }).compile();

    service = module.get(DepartmentService);
    deptRepo = module.get(getRepositoryToken(DepartmentEntity));
    userRepo = module.get(getRepositoryToken(UserEntity));
    userDeptRepo = module.get(getRepositoryToken(UserDepartmentEntity));
  });

  // ------------------------------------------------------------------------

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  // ------------------------------------------------------------------------
  it('findAll() should return list of departments', async () => {
    deptRepo.find.mockResolvedValue([{ id: 1 }]);

    const result = await service.findAll();

    expect(result).toEqual([{ id: 1 }]);
    expect(deptRepo.find).toHaveBeenCalled();
  });

  // ------------------------------------------------------------------------
  it('findOne() should return a department', async () => {
    deptRepo.findOne.mockResolvedValue({ id: 1 });

    const result = await service.findOne(1);

    expect(result).toEqual({ id: 1 });
    expect(deptRepo.findOne).toHaveBeenCalled();
  });

  // ------------------------------------------------------------------------
  it('findOne() should throw NotFoundException', async () => {
    deptRepo.findOne.mockResolvedValue(null);

    await expect(service.findOne(1)).rejects.toThrow(NotFoundException);
  });

  // ------------------------------------------------------------------------
  it('create() should create and save department', async () => {
    const dto = { departmentName: 'IT' };

    deptRepo.create.mockReturnValue(dto);
    deptRepo.save.mockResolvedValue({ id: 1, ...dto });

    const result = await service.create(dto);

    expect(result).toEqual({ id: 1, departmentName: 'IT' });
    expect(deptRepo.create).toHaveBeenCalledWith(dto);
    expect(deptRepo.save).toHaveBeenCalled();
  });

  // ------------------------------------------------------------------------
  it('update() should update department', async () => {
    const existing = { id: 1, departmentName: 'HR' };
    const dto = { departmentName: 'New HR' };

    deptRepo.findOne.mockResolvedValue(existing);
    deptRepo.save.mockResolvedValue({ id: 1, ...dto });

    const result = await service.update(1, dto);

    expect(result.departmentName).toBe('New HR');
  });

  // ------------------------------------------------------------------------
  it('remove() should delete department', async () => {
    deptRepo.delete.mockResolvedValue({ affected: 1 });

    const result = await service.remove(1);

    expect(result).toBe(true);
    expect(deptRepo.delete).toHaveBeenCalledWith(1);
  });

  // ------------------------------------------------------------------------
  it('addUserToDepartment() should create relation', async () => {
    const user = { userid: 'u1' };
    const dept = { id: 1 };

    userRepo.findOneBy.mockResolvedValue(user);
    deptRepo.findOneBy.mockResolvedValue(dept);

    userDeptRepo.create.mockReturnValue({ user, department: dept });
    userDeptRepo.save.mockResolvedValue({ user, department: dept, id: 10 });

    const result = await service.addUserToDepartment('u1', 1);

    expect(result).toEqual({ user, department: dept, id: 10 });
  });

  // ------------------------------------------------------------------------
  it('addUserToDepartment() should throw if user or dept not found', async () => {
    userRepo.findOneBy.mockResolvedValue(null);

    await expect(service.addUserToDepartment('u1', 1)).rejects.toThrow(NotFoundException);
  });
});
