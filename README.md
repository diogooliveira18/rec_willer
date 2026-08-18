npx prisma generate
//Carrega o prisma config e cria a pasta generate

npx prisma migrate dev --name init
//Faz o migrate do schema.prisma com o bd

npm run dev
//Roda o server
