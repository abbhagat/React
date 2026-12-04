import React from 'react';

export const Button = React.memo(({handleClick, children}) => {

  console.log('Rendering Button - ', children);
  return (
    <>
      <button onClick={handleClick}>{children}</button>
    </>
  )
});