require('dotenv').config({ path: '.env.test' });

process.env.NODE_ENV = 'test';
process.env.OPENAI_API_KEY = 'test-key';
process.env.AI_PROVIDER = 'openai';
process.env.AI_MODEL = 'gpt-4o-mini';

jest.setTimeout(30000);