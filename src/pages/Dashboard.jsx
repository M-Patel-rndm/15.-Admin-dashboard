import {useState,useCallback} from 'react';
import Card from '../components/Card';
import ItemForm from '../components/ItemForm';
export default function Dashboard(){
const [items,setItems]=useState(['Users','Products']);
const add=useCallback((n)=>setItems(i=>[...i,n]),[]);
return <div className='container-fluid'>
<div className='row'>
<div className='col-2 bg-light vh-100'><h4>Sidebar</h4><p>Overview</p><p>Reports</p></div>
<div className='col-10'>
<h2 className='mt-3'>Header</h2>
<div className='d-flex flex-wrap'>{items.map((i,x)=><Card key={x} title={i}/> )}</div>
<h4>Add Item</h4>
<ItemForm onAdd={add}/>
</div></div></div>;
}