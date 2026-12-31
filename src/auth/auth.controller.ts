import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { UseGuards, Get, Req } from '@nestjs/common';
import { JwtAuthGuard } from './guards/jwt-auth/jwt-auth.guard';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';


@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // Register
  @ApiOperation({summary: 'Register an existing user'})
  @ApiResponse({
    status: 201,
    description: 'User Registered Successfully'
  })
  @ApiResponse({
    status: 409,
    description: 'Conflict - Email Already registered'
  })
  @Post('register')
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(
      registerDto.email,
      registerDto.password,
    );
  }

  // Login
  @ApiOperation({summary: 'Login User'})
  @ApiResponse({
    status: 200,
    description: 'Login ssuccessfull'
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - Invalid Email or Password'
  })
 @Post('login')
  login(@Body() loginDto: LoginDto) {
  return this.authService.login(
    loginDto.email,
    loginDto.password,
  );
}
  @ApiBearerAuth('access-token')
  @ApiOperation({summary: 'Get authenticate User'})
  @ApiResponse({
    status: 200,
    description: 'User profile retrieved successfull'
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - Missing or Invalid JWT'
  })
  @Get('profile')
  @UseGuards(JwtAuthGuard)
  getProfile(@Req() req: any) {
    return {
      message: 'Authentication successful',
      user: req.user,
    };
  }
}
