import React, { Suspense } from 'react';
import Header from '@/components/organisms/header';

type Props = {
  children: React.ReactNode;
};

function Layout({ children }: Props) {
  return (
    <>
      <Suspense>
        <Header variant="default" />
      </Suspense>
      <div className="pt-18">{children}</div>
    </>
  );
}

export default Layout;
