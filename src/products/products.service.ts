import { BadRequestException, Injectable, InternalServerErrorException, Logger, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { ProductEntity } from './entities/product.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ProductsService {
  private readonly logger = new Logger("ProductsService")
  constructor(
    @InjectRepository(ProductEntity)
    private readonly productRepository: Repository<ProductEntity>,
  ) { }

  async create(createProductDto: CreateProductDto) {
    try {

      const product = new ProductEntity();
      product.title = createProductDto.title;
      product.price = createProductDto.price!;
      product.description = createProductDto.description!;
      product.slug = createProductDto.slug!;
      product.stock = createProductDto.stock!;
      product.sizes = createProductDto.sizes;
      product.gender = createProductDto.gender;

      await this.productRepository.save(product)
      return product;

    } catch (error) {
      this.handleErrors(error)
    }
  }

  async findAll() {
    try {

      const product = this.productRepository.find({});
      return product;

    } catch (error) {
      this.handleErrors(error)
    }
  }

  async findOne(id: string) {
    try {

      const product = this.productRepository.findOneBy({ id });
      if (!product) {
        throw new NotFoundException(`Producto con id ${id} no encontrado.`)
      }

      return product;

    } catch (error) {
      this.handleErrors(error)
    }
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    return `This action updates a #${id} product`;
  }

  async remove(id: string) {
    try {

      const product = await this.findOne(id);
      await this.productRepository.remove(product!);
      return product;

    } catch (error) {
      this.handleErrors(error);
    }
  }

  private handleErrors(error: any) {
    if (error.code === '23505') {
      throw new BadRequestException('El producto con este título o slug ya existe.');
    }
    this.logger.error(error);
    throw new InternalServerErrorException(error.message)
  }
}
