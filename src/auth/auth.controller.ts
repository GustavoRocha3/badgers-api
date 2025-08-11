import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Authentication')
@Controller('Authentication')
export class AuthController {
    constructor(private authService: AuthService) {}

    @Post('Login') // autentica o usuario, se tudo certo retorna o token jwt
    async login(@Body() LoginDto: LoginDto) {
        const user = await this.authService.validateUser(LoginDto.username, LoginDto.password); // aqui valida o usuário, se tudo certo retorna o objeto do usuário
        if(!user) {
            return { message: 'Usuário ou senha inválidos' };
        }

        const token = await this.authService.login(user)

        return token
    }
}