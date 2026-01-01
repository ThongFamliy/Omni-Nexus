import { z } from 'zod';
import { insertWalletSchema, insertMiniAppSchema, insertVmSchema, wallets, miniApps, vms } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  // Wallet
  wallet: {
    get: {
      method: 'GET' as const,
      path: '/api/wallet',
      responses: {
        200: z.custom<typeof wallets.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/wallet',
      input: z.object({}), // No input needed, auto-generate
      responses: {
        201: z.custom<typeof wallets.$inferSelect>(),
      },
    },
  },
  // Mini Apps
  miniApps: {
    list: {
      method: 'GET' as const,
      path: '/api/miniapps',
      responses: {
        200: z.array(z.custom<typeof miniApps.$inferSelect>()),
      },
    },
  },
  // Cloud VM
  vms: {
    list: {
      method: 'GET' as const,
      path: '/api/vms',
      responses: {
        200: z.array(z.custom<typeof vms.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/vms',
      input: insertVmSchema.pick({ name: true, specs: true }),
      responses: {
        201: z.custom<typeof vms.$inferSelect>(),
      },
    },
    action: {
      method: 'POST' as const,
      path: '/api/vms/:id/action',
      input: z.object({ action: z.enum(['start', 'stop', 'restart']) }),
      responses: {
        200: z.custom<typeof vms.$inferSelect>(),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
