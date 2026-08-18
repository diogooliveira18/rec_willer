-- DropForeignKey
ALTER TABLE "Desenvolvedor" DROP CONSTRAINT "Desenvolvedor_equipeId_fkey";

-- AddForeignKey
ALTER TABLE "Desenvolvedor" ADD CONSTRAINT "Desenvolvedor_equipeId_fkey" FOREIGN KEY ("equipeId") REFERENCES "Equipe"("id") ON DELETE CASCADE ON UPDATE CASCADE;
