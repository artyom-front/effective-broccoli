// src/domains/shared/config/env.ts

function getEnvVar(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing environment variable ${key}. Please check your .env file.`);
  }
  return value;
}

export const env = {
  DATABASE_URL: getEnvVar('DATABASE_URL'),
  // Мапим переменную BITRIX_WEBHOOK из твоего .env на удобное имя для кода
  BITRIX_WEBHOOK_URL: getEnvVar('BITRIX_WEBHOOK'), 
  // Секрет для NextAuth (обязателен для работы авторизации)
  NEXTAUTH_SECRET: getEnvVar('NEXTAUTH_SECRET'),
} as const;