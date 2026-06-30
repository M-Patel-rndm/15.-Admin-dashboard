import {useForm} from 'react-hook-form';
export default function ItemForm({onAdd}){
const {register,handleSubmit,formState:{errors},reset}=useForm();
return <form onSubmit={handleSubmit(d=>{onAdd(d.name);reset();})}>
<input className='form-control' {...register('name',{required:true})} placeholder='Item Name'/>
{errors.name&&<p className='text-danger'>Required</p>}
<button className='btn btn-primary mt-2'>Add</button>
</form>;
}