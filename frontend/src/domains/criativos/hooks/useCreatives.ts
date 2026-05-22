import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { notifications } from '@mantine/notifications';
import {
  createCreative,
  deleteCreative,
  fetchCreatives,
} from '../api/creatives';
import type { CreateCreativePayload, Creative } from '../types';

export const CRIATIVOS_QUERY_KEY = ['criativos', 'creatives'] as const;

export function useCreatives() {
  return useQuery<Creative[]>({
    queryKey: CRIATIVOS_QUERY_KEY,
    queryFn: fetchCreatives,
  });
}

export function useCreateCreative() {
  const qc = useQueryClient();
  return useMutation<Creative, Error, CreateCreativePayload>({
    mutationFn: createCreative,
    onSuccess: (data) => {
      qc.invalidateQueries({ queryKey: CRIATIVOS_QUERY_KEY });
      notifications.show({
        color: 'teal',
        title: 'Criativo salvo',
        message: `'${data.name}' adicionado à galeria.`,
      });
    },
    onError: () => {
      notifications.show({
        color: 'red',
        title: 'Falha ao salvar',
        message: 'Não consegui salvar o criativo. Tente novamente.',
      });
    },
  });
}

export function useDeleteCreative() {
  const qc = useQueryClient();
  return useMutation<void, Error, Creative>({
    mutationFn: (creative) => deleteCreative(creative.id),
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({ queryKey: CRIATIVOS_QUERY_KEY });
      notifications.show({
        color: 'teal',
        title: 'Criativo excluído',
        message: `'${variables.name}' removido.`,
      });
    },
    onError: (_error, variables) => {
      notifications.show({
        color: 'red',
        title: 'Falha ao excluir',
        message: `Não consegui excluir '${variables.name}'.`,
      });
    },
  });
}
