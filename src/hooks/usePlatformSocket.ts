
import { useCallback, useEffect, useRef, useState } from 'react';
import type { PlatformState } from '../types/platform';
import { getApiUrl, WS_URL } from '../config/api';

type SocketMessage = {
  type?: string;
  data?: PlatformState;
};

type ApiMethod = 'POST' | 'PATCH';

export function usePlatformSocket() {
  const [state, setState] = useState<PlatformState | null>(null);
  const [loading, setLoading] = useState(true);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mountedRef = useRef(false);

  const fetchSnapshot = useCallback(async () => {
    try {
      const response = await fetch(getApiUrl('/api/state'), {
        method: 'GET',
        headers: {
          Accept: 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Unable to fetch state (HTTP ${response.status})`);
      }

      const data = (await response.json()) as PlatformState;

      if (mountedRef.current) {
        setState(data);
        setError(null);
      }

      return data;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to reach backend';

      if (mountedRef.current) {
        setError(message);
      }

      throw err;
    } finally {
      if (mountedRef.current) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;

    let reconnectDelay = 2500;

    const scheduleReconnect = () => {
      if (
        !mountedRef.current ||
        reconnectTimerRef.current !== null
      ) {
        return;
      }

      reconnectTimerRef.current = setTimeout(() => {
        reconnectTimerRef.current = null;
        connect();
      }, reconnectDelay);

      reconnectDelay = Math.min(reconnectDelay * 1.5, 15000);
    };

    const connect = () => {
      if (!mountedRef.current) return;

      if (
        wsRef.current &&
        (wsRef.current.readyState === WebSocket.OPEN ||
          wsRef.current.readyState === WebSocket.CONNECTING)
      ) {
        return;
      }

      let socket: WebSocket;

      try {
        socket = new WebSocket(`${WS_URL}/ws`);
        wsRef.current = socket;
      } catch (err) {
        console.error('WebSocket creation failed:', err);
        scheduleReconnect();
        return;
      }

      socket.onopen = () => {
        if (!mountedRef.current) {
          socket.close();
          return;
        }

        reconnectDelay = 2500;
        setConnected(true);
        setError(null);

        console.log('BusBite WebSocket connected');
      };

      socket.onmessage = (event: MessageEvent) => {
        if (!mountedRef.current) return;

        try {
          const message = JSON.parse(String(event.data)) as SocketMessage;

          if (message.data !== undefined) {
            setState(message.data);
            setLoading(false);
            setError(null);
          }
        } catch (err) {
          console.error('Invalid WebSocket message:', err);
        }
      };

      socket.onerror = () => {
        console.error('BusBite WebSocket connection error');
        socket.close();
      };

      socket.onclose = () => {
        if (wsRef.current === socket) {
          wsRef.current = null;
        }

        if (!mountedRef.current) return;

        setConnected(false);
        scheduleReconnect();
      };
    };

    fetchSnapshot().catch(() => {
      // Error is already stored in state.
    });

    connect();

    return () => {
      mountedRef.current = false;

      if (reconnectTimerRef.current !== null) {
        clearTimeout(reconnectTimerRef.current);
        reconnectTimerRef.current = null;
      }

      const socket = wsRef.current;
      wsRef.current = null;

      if (socket) {
        socket.onopen = null;
        socket.onmessage = null;
        socket.onerror = null;
        socket.onclose = null;

        if (
          socket.readyState === WebSocket.OPEN ||
          socket.readyState === WebSocket.CONNECTING
        ) {
          socket.close();
        }
      }

      setConnected(false);
    };
  }, [fetchSnapshot]);

  const apiRequest = useCallback(
    async <T = unknown>(
      path: string,
      method: ApiMethod,
      body?: unknown
    ): Promise<T> => {
      const response = await fetch(getApiUrl(path), {
        method,
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: body !== undefined ? JSON.stringify(body) : undefined,
      });

      const responseText = await response.text();

      let result: unknown = {};

      if (responseText) {
        try {
          result = JSON.parse(responseText);
        } catch {
          throw new Error(
            `Invalid server response (HTTP ${response.status}): ${responseText.slice(0, 150)}`
          );
        }
      }

      if (!response.ok) {
        const message =
          typeof result === 'object' &&
          result !== null &&
          'error' in result &&
          typeof result.error === 'string'
            ? result.error
            : `Request failed (HTTP ${response.status})`;

        throw new Error(message);
      }

      return result as T;
    },
    []
  );

  const post = useCallback(
    <T = unknown>(path: string, body?: unknown) =>
      apiRequest<T>(path, 'POST', body),
    [apiRequest]
  );

  const patch = useCallback(
    <T = unknown>(path: string, body?: unknown) =>
      apiRequest<T>(path, 'PATCH', body),
    [apiRequest]
  );

  return {
    state,
    loading,
    connected,
    error,
    refresh: fetchSnapshot,
    post,
    patch,
  };
}
