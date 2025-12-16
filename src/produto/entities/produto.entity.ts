import { IsNotEmpty, IsNumber } from "class-validator";
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Categoria } from "../../categoria/entities/categoria.entity";

@Entity({name: "tb_produtos"})
export class Produto {

    @PrimaryGeneratedColumn()    
    id: number

    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    nome: string

    @IsNotEmpty()
    @Column({length: 255, nullable: false})
    descricao: string

    @IsNumber()
    @Column({ type: "decimal", precision: 64, scale: 2, nullable: false })
    preco: number

    @ManyToOne(() => Categoria, (categoria) => categoria.produto,{
        onDelete:"CASCADE"
    })
    categoria: Categoria
    
}