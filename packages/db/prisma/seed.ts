import { PrismaClient } from '../generated/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const password_hash = await bcrypt.hash('Admin@1234', 12);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@glowher.lk' },
    update: {},
    create: {
      full_name: 'GlowHer Admin',
      email: 'admin@glowher.lk',
      password_hash,
      role: 'admin',
      referral_code: 'ADMIN0001',
    },
  });

  console.log('Admin user ready:', admin.email);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
