import type { ReactNode } from "react";
import { Provider } from "react-redux";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import { store } from "./store";
import AuthInitializer from "../features/auth/components/AuthInitializer";
import { Toaster } from "sonner";
import NetworkStatusBanner from "@/components/shared/NetworkStatusBanner";
import { LazyMotion, domAnimation } from "framer-motion";

type ProvidersProps = {
  children: ReactNode;
};

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 min
      gcTime: 1000 * 60 * 30, // 30 min
      retry: 2,
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 10000),
    },

    mutations: {
      retry: 0,
    },
  },
});

export default function Providers({ children }: ProvidersProps) {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <LazyMotion features={domAnimation}>
          <AuthInitializer />
          <Toaster />
          {children}
          <NetworkStatusBanner />
        </LazyMotion>

        {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} />}
      </QueryClientProvider>
    </Provider>
  );
}
