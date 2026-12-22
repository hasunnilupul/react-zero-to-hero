import { infiniteQueryOptions, queryOptions } from '@tanstack/react-query';
import { fetchShow, fetchShowPage, searchShows } from './api.js';

export const showListQuery = () =>
  infiniteQueryOptions({
    queryKey: ['shows', 'list'],
    queryFn: ({ pageParam, signal }) => fetchShowPage(pageParam, signal),
    initialPageParam: 0,
    getNextPageParam: (lastPage, _pages, lastPageParam) =>
      lastPage.length === 0 ? undefined : lastPageParam + 1,
  });

export const showSearchQuery = (text) =>
  queryOptions({
    queryKey: ['shows', 'search', text],
    queryFn: ({ signal }) => searchShows(text, signal),
    enabled: text !== '',
  });

// Always a string key: the id is a string in the URL and a number in the API.
export const showQuery = (id) =>
  queryOptions({
    queryKey: ['shows', 'detail', String(id)],
    queryFn: ({ signal }) => fetchShow(id, signal),
  });
