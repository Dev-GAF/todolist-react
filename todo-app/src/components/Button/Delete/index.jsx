import './styles.css';
import { Trash2 } from 'lucide-react';


function Delete({ onClick })
{
   return(
      <>
         <button className='delete-button' onClick={onClick}><Trash2 size={16}/></button>
      </>
   )
}

export default Delete;