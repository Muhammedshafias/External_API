import { ApiProperty } from '@nestjs/swagger';

export class RemoveRoleDto {
  @ApiProperty({
    example: 8,
    description: 'ID of the user',
  })
  userId: number;

  @ApiProperty({
    example: 5,
    description: 'ID of the role to remove',
  })
  roleId: number;
}