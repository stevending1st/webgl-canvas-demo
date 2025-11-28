'use client';

import { isDevelopment } from '../constants';
import React, { ReactNode, createContext, useCallback, useContext, useMemo } from 'react';

export type AnalyticsContextProps = {
  fullContext: string;
};

export const AnalyticsContext = createContext<AnalyticsContextProps>({
  fullContext: '',
});

export function useAnalytics() {
  const context = useContext(AnalyticsContext);
  if (context === undefined) {
    throw new Error('useAnalytics must be used within an AnalyticsProvider');
  }
  return context;
}

type AnalyticsProviderProps = {
  children?: ReactNode;
  context: string; // TODO: This could be an enum in CCAEventData
};

export default function AnalyticsProvider({ children, context }: AnalyticsProviderProps) {
  const { fullContext: previousContext } = useAnalytics();

  const fullContext = [previousContext, context].filter((c) => !!c).join('_');
  const logEventWithContext = useCallback(
    (eventName: string) => {
      const sanitizedEventName = eventName.toLocaleLowerCase();
      if (typeof window === 'undefined') return;

      if (isDevelopment) {
        console.log('\nlogEventWithContext: \n', {
          eventName,
          sanitizedEventName,
          fullContext,
          page_path: window.location.pathname,
        });
        return;
      }
    },
    [fullContext],
  );

  const values = useMemo(
    () => ({ logEventWithContext, fullContext }),
    [fullContext, logEventWithContext],
  );

  return <AnalyticsContext.Provider value={values}>{children}</AnalyticsContext.Provider>;
}
