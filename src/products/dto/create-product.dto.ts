import { IsArray, IsIn, IsInt, IsNumber, IsOptional, IsPositive, IsString, MinLength } from "class-validator";

export class CreateProductDto {


    @IsString({ message: 'El título debe ser una cadena de texto.' })
    @MinLength(1, { message: 'El título no puede estar vacío.' })
    title: string;


    @IsNumber({}, { message: 'El precio debe ser un número.' })
    @IsPositive({ message: 'El precio debe ser un número positivo.' })
    @IsOptional()
    price?: number;


    @IsString({ message: 'La descripción debe ser una cadena de texto.' })
    @IsOptional()
    description?: string;


    @IsString({ message: 'El slug debe ser una cadena de texto.' })
    @IsOptional()
    slug: string;


    @IsInt({ message: 'El stock debe ser un número entero.' })
    @IsPositive({ message: 'El stock debe ser un número positivo.' })
    @IsOptional()
    stock?: number;


    @IsString({ each: true, message: 'Cada talla debe ser una cadena de texto.' })
    @IsArray({ message: 'Las tallas deben ser un arreglo.' })
    sizes: string[];


    @IsIn(['men','women','kid','unisex'], { message: 'El género debe ser uno de: men, women, kid, unisex.' })
    gender: string;
}
