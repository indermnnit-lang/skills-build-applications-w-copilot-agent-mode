import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import request from 'supertest';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import { createApp } from '../src/app.js';

let mongo: MongoMemoryServer;
const app = createApp();

beforeAll(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
}, 60_000);
afterAll(async () => {
  await mongoose.disconnect();
  await mongo.stop();
});

describe('API input validation', () => {
  it('rejects activity minutes below the schema minimum with 400', async () => {
    const response = await request(app).post('/api/activities').send({
      userId: new mongoose.Types.ObjectId().toString(),
      teamId: new mongoose.Types.ObjectId().toString(),
      type: 'run',
      minutes: 0.5,
    });
    expect(response.status).toBe(400);
  });

  it('rejects a team without a mascot with 400', async () => {
    const response = await request(app).post('/api/teams').send({ name: 'Octocats' });
    expect(response.status).toBe(400);
  });
});
