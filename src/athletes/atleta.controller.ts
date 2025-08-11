import { Controller, Post, Body, Get, Delete, Param, NotFoundException, ParseIntPipe } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Atleta } from './atleta.entity';
import { CreateAtletaDto } from 'src/athletes/dto/create-atleta.dto';
import { ApiTags, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';

@ApiTags('Athletes')
@ApiBearerAuth('jwt-auth')
@Controller('Athletes')
export class AtletaController {
    constructor(
        @InjectRepository(Atleta)
        private readonly atletaRepository: Repository<Atleta>,
    ) {}

    @Post('InsertAthlete')
    @ApiResponse({
        status: 201,
        description: 'O atleta foi criado com sucesso.',
        content: {
            'application/json': {
                example: {
                    "id": 101,
                    "name": "Tom Brady",
                    "age": 45,
                    "timeAtTeam": 1,
                    "posicao": {
                        "id": 1,
                        "name": "Quarterback"
                    }
                }
            }
        }
    })
    @ApiResponse({
        status: 400,
        description: 'Dados de entrada inválidos.',
        content: {
            'application/json': {
                examples: {
                    'Idade negativa': {
                        value: {
                            "message": [ "idade não pode ser menor que 0" ],
                            "error": "Bad Request",
                            "statusCode": 400
                        },
                        description: 'A idade não pode ser um valor negativo'
                    },
                    'Nome vazio': {
                        value: {
                            "message": [ "Nome não pode ser vazio" ],
                            "error": "Bad Request",
                            "statusCode": 400
                        },
                        description: 'O nome não pode ser vazio'
                    }
                }
            }
        }
    })
    async create(@Body() atletaDto: CreateAtletaDto) {
        const newAtleta = this.atletaRepository.create({
            ...atletaDto, // Copia name, age, timeAtTeam
            posicao: { id: atletaDto.positionId } // Mapeia o ID para a relação
        });
        return this.atletaRepository.save(newAtleta);
    }

    @Get('GetAllAthletes')
    @ApiResponse({
        status: 200,
        description: 'Retorna a lista de todos os atletas.',
        content: {
            'application/json': {
                example: [
                    { "id": 1, "name": "Rob Gronkowski", "age": 34, "timeAtTeam": 2, "posicao": { "id": 2, "name": "Tight End" } },
                    { "id": 2, "name": "Julian Edelman", "age": 37, "timeAtTeam": 10, "posicao": { "id": 3, "name": "Wide Receiver" } }
                ]
            }
        }
    })
    async findAll() {
        return this.atletaRepository.find({ relations: ['posicao']})
    }

    @Delete('DeleteAthlete/:id')
    @ApiResponse({
        status: 200,
        description: 'Atleta deletado com sucesso.',
        content: {
            'application/json': {
                example: { message: 'Atleta com id 1 deletado com sucesso.' }
            }
        }
    })
    @ApiResponse({
        status: 404,
        description: 'Atleta não encontrado.',
        content: {
            'application/json': {
                example: { "message": "Atleta com id 999 não encontrado", "error": "Not Found", "statusCode": 404 }
            }
        }
    })
    async delete(@Param('id', ParseIntPipe) id: number) {
        const athlete = await this.atletaRepository.findOne({ where: { id } });
        if(!athlete) {
            throw new NotFoundException(`Atleta com id ${id} não encontrado`);
        }

        await this.atletaRepository.delete(id);
        return { message: `Atleta com id ${id} deletado com sucesso.` };
    }
}
