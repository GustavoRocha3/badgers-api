import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';

//models
import { Atleta } from './athletes/atleta.entity';
import { Posicao } from './positions/posicao.entity';  
import { User } from './users/users.entity'; 

//controllers
import { AtletaController } from './athletes/atleta.controller';
import { PosicaoController } from './positions/posicao.controller';
import { UserController } from './users/user.controller';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATEBASE_URL, // usa a variável de ambiente definida no .env,
      autoLoadEntities: true, // carrega automaticamente as entidades
      synchronize: true, // sincroniza o banco de dados com as entidades (não recomendado para produção)
      entities:[Atleta, Posicao, User],
      ssl: {
        rejectUnauthorized: false, // necessário para conexões SSL com NeonDB
      },
    }),
    TypeOrmModule.forFeature([Atleta, Posicao, User]),
    AuthModule,
  ],
  controllers: [AtletaController, PosicaoController, UserController],
  providers: [AppService],
})
export class AppModule {}
