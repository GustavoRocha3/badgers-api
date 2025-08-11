import { Controller, Post, Body, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './users.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { ApiTags } from '@nestjs/swagger';
import * as bcrypt from 'bcrypt';

@ApiTags('Users')
@Controller('Users')
export class UserController {
    constructor(
        @InjectRepository(User)
        private readonly userRep: Repository<User>
    ) {}

    @Post('InsertUser') // cria um novo usuário
    async create(@Body() user: CreateUserDto) {
    const userExists = await this.userRep.findOne({ where: { username: user.user}});
    if (userExists) {
        throw new BadRequestException('Usuário já existe');
    }

    const hashedPassword = await bcrypt.hash(user.password, 10)
    const newUser = this.userRep.create({
        username: user.user,
        password: hashedPassword
    })
        return this.userRep.save(newUser);
    }
}
