import {Routes,Route,Link} from 'react-router-dom';
import {lazy,Suspense} from 'react';
const Dashboard=lazy(()=>import('./pages/Dashboard'));
export default function App(){
return <>
<nav className='navbar navbar-dark bg-dark px-3'><span className='navbar-brand'>Dashboard</span><Link className='btn btn-light' to='/'>Home</Link></nav>
<Suspense fallback={<h2>Loading...</h2>}>
<Routes><Route path='/' element={<Dashboard/>}/></Routes>
</Suspense></>;
}