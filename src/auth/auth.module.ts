import { Module } from "@nestjs/common";
import { JwtModule, JwtService } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './jwt.strategy';
import { JwtAuthGuard } from "./jwt-auth.guard"; 
import { LocalAuthGuard } from "./local-auth.guard"; 
import { UsersService } from '../users/users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from "src/users/users.entity";
import { ConfigModule } from '@nestjs/config';

@Module({
    imports: [
        ConfigModule.forRoot({ isGlobal: true}),// carrega as variáveis do .env
        JwtModule.register({
            secret: process.env.AUTH_SECRET,
            signOptions: { expiresIn: '1h' }
        }),
        TypeOrmModule.forFeature([User]),
        PassportModule,
    ],
    providers: [AuthService, JwtStrategy, JwtAuthGuard, LocalAuthGuard, UsersService],
    controllers: [AuthController],
    exports: [JwtAuthGuard, LocalAuthGuard],
})

export class AuthModule {}