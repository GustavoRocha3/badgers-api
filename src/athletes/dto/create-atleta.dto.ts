import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsNotEmpty, IsString, Min } from "class-validator";

export class CreateAtletaDto {
    @ApiProperty({ example: 'Tom Brady', description: 'Nome do atleta' })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({ example: 45, description: 'Idade do atleta' })
    @IsInt()
    @Min(0)
    age: number;

    @ApiProperty({ example: 1, description: 'Tempo no time em anos' })
    @IsInt()
    @Min(0)
    timeAtTeam: number;

    @ApiProperty({ example: 1, description: 'ID da posição do atleta' })
    @IsInt()
    positionId: number;
}