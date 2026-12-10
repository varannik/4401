import React, { Suspense } from 'react';
import Header from '@/components/organisms/header';

type Props = {
  children: React.ReactNode;
};

function Layout({ children }: Props) {
  return (
    <>
      <Suspense>
        <Header />
      </Suspense>
      {children}
    </>
  );
}

export default Layout;
