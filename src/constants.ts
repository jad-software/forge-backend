import dotenv from 'dotenv';
dotenv.config();

export const POSTGRES_URL = process.env.POSTGRES_URL;

export const data_providers = {
  DATA_SOURCE: 'DATA_SOURCE',
};

export const jwt_constants = {
  JWT_SECRET: process.env.JWT_SECRET,
};

export const bcrypt_salt = 10;
