
import {
  Injectable,
  ServiceUnavailableException,
} from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(
    private readonly httpService: HttpService,
    private readonly prisma: PrismaService,
  ) {}

  // Fetch users from external API and save to MySQL
  async syncUsers() {
    try {
      const response = await firstValueFrom(
        this.httpService.get(
          'https://jsonplaceholder.typicode.com/users',
        ),
      );

      const externalUsers = response.data;

      let syncedCount = 0;

      for (const user of externalUsers) {
        await this.prisma.user.upsert({
          where: {
            externalId: user.id,
          },
          update: {
            name: user.name,
            username: user.username,
            email: user.email,
            phone: user.phone,
            website: user.website,
            city: user.address.city,
            companyName: user.company.name,
          },
          create: {
            externalId: user.id,
            name: user.name,
            username: user.username,
            email: user.email,
            phone: user.phone,
            website: user.website,
            city: user.address.city,
            companyName: user.company.name,
          },
        });

        syncedCount++;
      }

      return {
        message: 'Users synchronized successfully',
        totalUsers: syncedCount,
      };
    } catch (error) {
      console.error('User synchronization failed:', error);
      throw new ServiceUnavailableException(
        'Unable to synchronize users from external API',
      );
    }
  }

  // Get all users
  async findAll() {
    return this.prisma.user.findMany();
  }

  // Get user by ID
  async findOne(id: number) {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }

  // Delete user
  async remove(id: number) {
    return this.prisma.user.delete({
      where: { id },
    });
  }
}

