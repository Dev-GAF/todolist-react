import './styles.css';
import { Trash2 } from 'lucide-react';


function Delete()
{
   return(
      <>
         <button className='delete-button'><Trash2 size={16}/></button>
      </>
   )
}

export default Delete;