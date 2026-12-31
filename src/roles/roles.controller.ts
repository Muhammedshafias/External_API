
import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
} from '@nestjs/common';

import { RolesService } from './roles.service';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  // Get all roles
  @Get()
  findAll() {
    return this.rolesService.findAll();
  }

  // Get roles assigned to a user
  @Get('user/:userId')
  getUserRoles(@Param('userId') userId: string) {
    return this.rolesService.getUserRoles(Number(userId));
  }
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('SUPERADMIN')
    @Post('assign')
    assignRole(
    @Body('userId') userId: number,
    @Body('roleId') roleId: number,
    ) {
        return this.rolesService.assignRole(
            Number(userId),
            Number(roleId),
        );
    }
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('SUPERADMIN')
    @Delete('remove')
    removeRole(
    @Body('userId') userId: number,
    @Body('roleId') roleId: number,
    ) {
        return this.rolesService.removeRole(
            Number(userId),
            Number(roleId),
        );
    }
}
