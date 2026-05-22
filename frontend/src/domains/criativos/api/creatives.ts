import { apiClient } from '@/domains/auth/api/client';
import type { PaginatedResponse } from '@/lib/types';
import type { Creative, CreateCreativePayload } from '../types';

export async function fetchCreatives(): Promise<Creative[]> {
  const { data } = await apiClient.get<PaginatedResponse<Creative>>(
    '/v1/criativos/creatives/',
  );
  return data.results;
}

export async function createCreative(
  payload: CreateCreativePayload,
): Promise<Creative> {
  const { data } = await apiClient.post<Creative>(
    '/v1/criativos/creatives/',
    payload,
  );
  return data;
}

export async function deleteCreative(id: string): Promise<void> {
  await apiClient.delete(`/v1/criativos/creatives/${id}/`);
}
