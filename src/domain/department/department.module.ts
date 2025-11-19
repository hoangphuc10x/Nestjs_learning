import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DepartmentEntity } from './entities/department.entity';
import { UserDepartmentEntity } from './entities/user-department.entity';
import { DepartmentService } from './department.service';
import { DepartmentResolver } from './department.resolver';
import { UserEntity } from '../users/entities/users.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DepartmentEntity, UserDepartmentEntity, UserEntity])],
  providers: [DepartmentService, DepartmentResolver],
  exports: [DepartmentService],
})
export class DepartmentModule {}
