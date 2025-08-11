import { Controller , Post, Body, Get, UseGuards} from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Posicao } from './posicao.entity';
import { CreatePosicaoDto } from './dto/create-posicao.dto'
import { ApiBearerAuth, ApiTags, ApiResponse } from '@nestjs/swagger';

@ApiTags('Positions')
@ApiBearerAuth('jwt-auth')  
@Controller('Positions')
export class PosicaoController {
    constructor(
        @InjectRepository(Posicao)
        private readonly posicaoRepository: Repository<Posicao>,
    ){}

    @UseGuards(JwtAuthGuard)
    @Post('InsertPosition')
    @ApiResponse({
        status: 201,
        description: 'A posição foi criada com sucesso.',
        content: {
            'application/json': {
                example: {
                    "id": 1,
                    "name": "Quarterback",
                }
            }
        }
    })
    async create(@Body() posicao: CreatePosicaoDto) {
        return this.posicaoRepository.save(posicao)
    }

    @UseGuards(JwtAuthGuard)
    @Get('GetAllPositions')
    @ApiResponse({
        status: 200,
        description: 'Lista de todas as posições.',
        content: {
            'application/json': {
                example: [
                    {
                        "id": 1,
                        "name": "Quarterback"
                    }
                ]
            }
        }
    })
    async findAll() {
        return this.posicaoRepository.find()
    }
}