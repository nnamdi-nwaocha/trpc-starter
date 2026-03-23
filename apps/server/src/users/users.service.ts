import { Injectable } from '@nestjs/common';

export type User = {
  id: string;
  name: string;
};

@Injectable()
export class UsersService {
  findById(id: string): User {
    return { id, name: 'John Doe' };
  }

  create(data: Partial<User>): User {
    return { id: '1', name: data.name ?? 'John Doe' };
  }
}
