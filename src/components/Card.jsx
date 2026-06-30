import React from 'react';
export default React.memo(function Card({title}){return <div className='card p-3 m-2'><h5>{title}</h5></div>;});