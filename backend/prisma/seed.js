import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🔄 Insertando datos iniciales...');

  // Crear usuario admin
  const hashedPassword = await bcrypt.hash('123456', 10);
  const admin = await prisma.usuario.upsert({
    where: { email: 'admin@panaderia.com' },
    update: {},
    create: {
      nombre: 'Administrador General',
      email: 'admin@panaderia.com',
      password: hashedPassword,
      rol: 'ADMIN',
      telefono: '999999999',
    },
  });

  // Cliente genérico para ventas rápidas
  const cliente = await prisma.cliente.upsert({
    where: { email: 'generico@venta.com' },
    update: {},
    create: {
      nombre: 'Venta Mostrador',
      email: 'generico@venta.com',
      telefono: '000000000',
    },
  });

  // Producto inicial
  const producto = await prisma.producto.upsert({
    where: { codigo: 'PAN001' },
    update: {},
    create: {
      codigo: 'PAN001',
      nombre: 'Pan Francés',
      descripcion: 'Pan básico de mostrador',
      precio: 0.30,
      stock: 100,
      activo: true,
    },
  });

  // Movimiento de inventario inicial
  await prisma.movimientoInventario.create({
    data: {
      productoId: producto.id,
      cantidad: 100,
      tipo: 'ENTRADA',
      motivo: 'Stock inicial',
      creadoPor: admin.id,
    },
  });

  console.log('✅ Seed completo: admin + cliente + producto + stock inicial');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
