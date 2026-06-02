import React from 'react';

const Appshell = ({ children }: { children: React.ReactNode }) => {
  console.log("Manual Appshell mock is being used!");
  return <div data-testid="mock-appshell">{children}</div>;
};

export default Appshell;
