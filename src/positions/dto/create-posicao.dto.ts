import { ApiProperty } from "@nestjs/swagger";

export class CreatePosicaoDto {
    @ApiProperty()
    name: string;
}