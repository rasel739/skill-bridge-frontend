import React from 'react';

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className='min-h-screen bg-linear-to-br from-primary/10 to-secondary/10'>{children}</div>
  );
};

export default AuthLayout;
