import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Posicao } from "../positions/posicao.entity";

@Entity('atletas')
export class Atleta {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    age: number;

    @Column()
    timeAtTeam: number;

    @ManyToOne(() => Posicao)
    @JoinColumn({ name: 'posicaoId' })
    posicao: Posicao;
}