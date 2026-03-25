import { Injectable } from '@nestjs/common';
import { Role } from '../roles/role.enum';

@Injectable()
export class MenuService {
  getMenu(role: Role) {
    if (role === Role.ADMIN) {
      return ['Dashboard', 'Users', 'Technicians', 'Settings'];
    }

    if (role === Role.TECHNICIAN) {
      return ['Dashboard', 'Assigned Tasks'];
    }

    return ['Dashboard', 'Profile'];
  }
}