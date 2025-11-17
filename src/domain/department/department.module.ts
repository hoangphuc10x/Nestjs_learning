import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Department } from './entities/department.entity';
import { UserDepartment } from './entities/user-department.entity';
import { DepartmentService } from './department.service';
import { DepartmentController } from './department.controller';
import { DepartmentResolver } from './department.resolver';
import { UserEntity } from '../users/entities/users.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Department, UserDepartment, UserEntity])],
  controllers: [DepartmentController],
  providers: [DepartmentService, DepartmentResolver],
  exports: [DepartmentService],
})
export class DepartmentModule {}
