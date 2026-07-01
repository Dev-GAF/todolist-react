import './styles.css';

import Complete from '../Button/Complete/index';
import Delete from '../Button/Delete/index';

function Card()
{
   return(
      <div className='card'>
         <div className='description'>
            <p className='task'>Banho Gelado</p>
            <small className='category-task'>Pessoal</small>
         </div>
         <div className='buttons'>
            <Complete />
            <Delete />
         </div>
      </div>
   )
}

export default Card;