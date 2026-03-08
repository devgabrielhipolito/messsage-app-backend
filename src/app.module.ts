import { Module } from '@nestjs/common';
import { PrismaModule } from './application/prisma/prisma.module';
import { UserModule } from './application/user/user.module';
import { AuthModule } from './application/auth/auth.module';
import { GatewayModule } from './application/gateway/gateway.module';

@Module({
    imports: [PrismaModule, UserModule, AuthModule, GatewayModule],
})
export class AppModule {}
