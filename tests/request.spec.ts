import type { AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { describe, expect, it, vi } from 'vitest';
import { BACKEND_ERROR_CODE, createFlatRequest } from '../packages/axios/src';

interface ServiceResponse {
  code: string;
  msg: string;
  data: { id: number };
}

function createAdapter(data: ServiceResponse) {
  return async (config: InternalAxiosRequestConfig): Promise<AxiosResponse<ServiceResponse>> => ({
    config,
    data,
    headers: {},
    status: 200,
    statusText: 'OK'
  });
}

function createRequest(data: ServiceResponse, onError = vi.fn()) {
  return createFlatRequest<ServiceResponse, { id: number }, Record<string, never>>(
    { adapter: createAdapter(data) },
    {
      isBackendSuccess: response => response.data.code === '0000',
      transform: response => response.data.data,
      onError
    }
  );
}

describe('request', () => {
  it('transforms successful responses', async () => {
    const request = createRequest({ code: '0000', msg: 'ok', data: { id: 1 } });

    const { data, error } = await request({ url: '/success' });

    expect(data).toEqual({ id: 1 });
    expect(error).toBeNull();
  });

  it('returns backend errors through the flat result', async () => {
    const onError = vi.fn();
    const request = createRequest({ code: '5000', msg: 'failed', data: { id: 0 } }, onError);

    const { data, error } = await request({ url: '/backend-error' });

    expect(data).toBeNull();
    expect(error).toMatchObject({ code: BACKEND_ERROR_CODE });
    expect(onError).toHaveBeenCalledOnce();
  });
});
