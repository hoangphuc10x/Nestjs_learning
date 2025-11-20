import { registerEnumType } from '@nestjs/graphql';

export enum Role {
  Admin = '1',
  User = '2',
}

registerEnumType(Role, {
  name: 'Role',
});
