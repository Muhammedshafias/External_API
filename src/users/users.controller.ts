
import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  ParseIntPipe,
  NotFoundException,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';

import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { ApiTags ,ApiOperation ,ApiResponse ,ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // POST /users/sync
  @Post('sync')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({summary: 'Synchronize users from external API'})
  @ApiResponse({
    status: 200,
    description: 'Users synchronized successfully',

  })
  syncUsers() {
    return this.usersService.syncUsers();
  }

  // GET /users
  @Get()
  @ApiOperation({summary: 'Get all users'})
  @ApiResponse({
    status: 200,
    description: 'list if all users retrieved successfully',

  })
  findAll() {
    return this.usersService.findAll();
  }

  // GET /users/:id
  @Get(':id')
   @ApiOperation({summary: 'Get user by Id'})
  @ApiResponse({
    status: 200,
    description: 'User retrieved successfully',

  })
  @ApiResponse({
    status: 404,
    description: 'User Not Found',

  })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const user = await this.usersService.findOne(id);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  // DELETE /users/:id - ADMIN and SUPERADMIN only
  @ApiBearerAuth('access-token')
  @ApiOperation({summary:'Delete a user (ADMIN or SUPERADMIN) only'})
  @ApiResponse({
    status: 200,
    description: 'User Deleted successfully',

  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - Invalid or Missing JWT',

  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Insufficient Role Permission',

  })
  @ApiResponse({
    status: 404,
    description: 'User Not Found',

  })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'SUPERADMIN')
  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    const user = await this.usersService.findOne(id);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    await this.usersService.remove(id);

    return {
      message: 'User deleted successfully',
    };
  }
}