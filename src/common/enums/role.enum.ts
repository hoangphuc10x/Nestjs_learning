import { registerEnumType } from '@nestjs/graphql';

export enum Role {
  User = '1',
  Admin = '2',
}

registerEnumType(Role, {
  name: 'Role',
});
