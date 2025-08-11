import { ApiProperty } from "@nestjs/swagger";

export class CreateUserDto {
    @ApiProperty()
    user: string;

    @ApiProperty()
    password: string;
}