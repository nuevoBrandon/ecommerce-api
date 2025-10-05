
<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

# Teslo Shop - API de Ecommerce

Proyecto backend construido con NestJS para gestionar una tienda en línea.

## Requisitos previos

- Node.js >= 18
- Docker y Docker Compose

## Instalación

1. Instala las dependencias:
   ```bash
   yarn install
   # o
   npm install
   ```

2. Levanta la base de datos (PostgreSQL) con Docker Compose:
   ```bash
   docker compose up -d
   ```

3. Configura las variables de entorno en un archivo `.env` si es necesario.

## Comandos útiles

- Iniciar el servidor en modo desarrollo:
  ```bash
  yarn start:dev
  # o
  npm run start:dev
  ```

- Ejecutar pruebas:
  ```bash
  yarn test
  # o
  npm test
  ```

- Formatear el código:
  ```bash
  yarn format
  # o
  npm run format
  ```
