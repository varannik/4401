import React from 'react';

interface ComponentProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  condition: boolean;
}

export function RenderIfCondition({ condition, children, fallback }: ComponentProps): React.JSX.Element {
  if (!condition) {
    return <>{fallback ?? null}</>;
  }

  return <>{children}</>;
}
