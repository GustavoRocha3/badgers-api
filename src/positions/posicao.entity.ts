import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('posicoes')
export class Posicao {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

}