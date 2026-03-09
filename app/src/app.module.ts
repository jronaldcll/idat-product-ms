 
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PersistenceModule } from './infrastructure/persistence/persistence.module';
import { ApplicationModule } from './application/application.module';
import {
  configDBCredentials,
  configs,
  isDeployed,
} from './config/platform.config';
import { CacheModule } from '@nestjs/cache-manager';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: isDeployed() ? [configDBCredentials, configs] : [configs],
      ignoreEnvFile: isDeployed(),
      isGlobal: true,
      cache: true,
      envFilePath: ['.env.local', '.env'],
    }),
    CacheModule.register(
      {isGlobal: true,}
    ),
    PersistenceModule.register(),
    ApplicationModule,
  ],
})
export class AppModule { }
