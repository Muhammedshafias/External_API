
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
import { ApiTags,ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AssignRoleDto } from './dto/assign-role.dto';
import { RemoveRoleDto } from './dto/remove-role.dto';
@ApiTags('Roles')
@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  // Get all roles
  @ApiOperation({summary: 'Get All Roles'})
  @ApiResponse({
    status: 200,
    description: 'All roles retrieved Successfullly '
  })
  @Get()
  findAll() {
    return this.rolesService.findAll();
  }

  // Get roles assigned to a user
  @ApiOperation({summary: 'Get roles assigned to a user'})
  @ApiResponse({
    status: 200,
    description: 'Role retrieved successfully'
  })
   @ApiResponse({
    status: 404,
    description: 'User not found'
  })
  @Get('user/:userId')
  getUserRoles(@Param('userId') userId: string) {
    return this.rolesService.getUserRoles(Number(userId));
  }
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Assign a role to a user (SUPERADMIN) only'})
  @ApiResponse({
    status: 201,
    description: 'Role assigned successfully'
  })
   @ApiResponse({
    status: 401,
    description: 'Unauthorized - 401 Unauthorized - Missing or Invalid JWT'
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - SUPERADMIN Permission Required'
  })
  @ApiResponse({
    status: 404,
    description: 'user or role not found'
  })
  @ApiResponse({
  status: 409,
  description: 'Role Already assigned',
})
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('SUPERADMIN')
    @Post('assign')
    assignRole(@Body() assignRoleDto: AssignRoleDto) {
    return this.rolesService.assignRole(
      Number(assignRoleDto.userId),
      Number(assignRoleDto.roleId),
    );
}
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Remove a role from user (SUPERADMIN) only'})
  @ApiResponse({
    status: 200,
    description: 'Role removed successfully'
  })
   @ApiResponse({
    status: 401,
    description: 'Unauthorized - Missing or Invalid JWT'
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - SUPERADMIN Permission Required'
  })
  @ApiResponse({
    status: 404,
    description: 'Role Assignment not found'
  })
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('SUPERADMIN')
    @Delete('remove')
    removeRole(@Body() removeRoleDto: RemoveRoleDto) {
    return this.rolesService.removeRole(
      Number(removeRoleDto.userId),
      Number(removeRoleDto.roleId),
    );
  }
}
