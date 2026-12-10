import {
  type QueryParams,
  type QueryResponseInitial,
  type UseQueryOptionsDefinedInitial,
} from '@sanity/react-loader';
import * as queryStore from '@sanity/react-loader';
import type { SanitySettingsQuery } from '@/types/sanity-payloads';
import { settingsQuery } from '../lib/queries';

/**
 * Exports to be used in client-only or components that render both server and client
 */
export const useQuery = <QueryResponseResult = unknown, QueryResponseError = unknown>(
  query: string,
  params?: QueryParams,
  options?: UseQueryOptionsDefinedInitial<QueryResponseResult>
) => {
  const snapshot = queryStore.useQuery<QueryResponseResult, QueryResponseError>(
    query,
    params,
    options
  );

  // Always throw errors if there are any
  if (snapshot.error) {
    throw new Error(String(snapshot.error));
  }

  return snapshot;
};

/**
 * Loaders that are used in more than one place are declared here, otherwise they're colocated with the component
 */
export function useSettings(initial: QueryResponseInitial<SanitySettingsQuery>) {
  return useQuery<SanitySettingsQuery>(settingsQuery, {}, { initial });
}
