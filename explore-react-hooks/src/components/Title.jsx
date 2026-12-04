import React from 'react';

export const Title = React.memo(() => {
  console.log('Rendering Title Component');
  return (
    <>
      <h2>Title Component</h2>
    </>
  )
});