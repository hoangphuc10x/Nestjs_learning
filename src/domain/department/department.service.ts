import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DepartmentEntity } from './entities/department.entity';
import { UserDepartmentEntity } from './entities/user-department.entity';
import { CreateDepartmentDto } from './dto/create-department.dto';
import { UpdateDepartmentDto } from './dto/update-department.dto';
import { UserEntity } from '../users/entities/users.entity';

@Injectable()
export class DepartmentService {
  constructor(
    @InjectRepository(DepartmentEntity)
    private departmentRepo: Repository<DepartmentEntity>,

    @InjectRepository(UserEntity)
    private userRepo: Repository<UserEntity>,

    @InjectRepository(UserDepartmentEntity)
    private userDeptRepo: Repository<UserDepartmentEntity>,
  ) {}

  findAll() {
    return this.departmentRepo.find({ relations: ['userDepartments', 'userDepartments.user'] });
  }

  async findOne(id: number) {
    const dept = await this.departmentRepo.findOne({
      where: { id },
      relations: ['userDepartments', 'userDepartments.user'],
    });
    if (!dept) throw new NotFoundException(`Department #${id} not found`);
    return dept;
  }

  create(dto: CreateDepartmentDto) {
    const dept = this.departmentRepo.create(dto);
    return this.departmentRepo.save(dept);
  }

  async update(id: number, dto: UpdateDepartmentDto) {
    const dept = await this.findOne(id);
    Object.assign(dept, dto);
    return this.departmentRepo.save(dept);
  }

  async remove(id: number) {
    await this.departmentRepo.delete(id);
    return true;
  }

  async addUserToDepartment(userId: string, departmentId: number) {
    const user = await this.userRepo.findOneBy({ userid: userId });
    const dept = await this.departmentRepo.findOneBy({ id: departmentId });

    if (!user || !dept) throw new NotFoundException('User or Department not found');

    const record = this.userDeptRepo.create({ user, department: dept });
    return this.userDeptRepo.save(record);
  }
}
