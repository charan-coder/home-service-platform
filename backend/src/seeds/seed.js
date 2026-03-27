import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { db } from '../config/firebase.js';
import { nowTimestamp } from '../utils/helpers.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function run() {
  const source = path.resolve(__dirname, '../../../sample-data.json');
  const raw = await fs.readFile(source, 'utf8');
  const data = JSON.parse(raw);

  const defaultProviderId = process.env.SEED_PROVIDER_ID || 'demo-provider-id';
  const defaultCustomerId = process.env.SEED_CUSTOMER_ID || 'demo-customer-id';

  const insertedServiceIds = [];

  for (const service of data.services || []) {
    const payload = {
      ...service,
      providerId: defaultProviderId,
      createdAt: nowTimestamp(),
      updatedAt: nowTimestamp(),
      avgRating: 0,
      ratingsCount: 0
    };
    const doc = await db.collection('services').add(payload);
    insertedServiceIds.push(doc.id);
  }

  for (const booking of data.bookings || []) {
    await db.collection('bookings').add({
      ...booking,
      serviceId: insertedServiceIds[0] || 'unknown-service',
      serviceTitle: 'Seeded Service',
      providerId: defaultProviderId,
      customerId: defaultCustomerId,
      customerName: 'Seed User',
      createdAt: nowTimestamp(),
      updatedAt: nowTimestamp()
    });
  }

  console.log('Seeding completed.');
}

run().catch((err) => {
  console.error('Seeding failed:', err);
  process.exit(1);
});
