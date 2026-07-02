import './styles.css';

import Complete from '../Button/Complete/index';
import Delete from '../Button/Delete/index';

function Card({ todo })
{
   return(
      <div className='card'>
         <div className='description'>
            <p className='task'>{todo.text}</p>
            <small className='category-task'>{todo.category}</small>
         </div>
         <div className='buttons'>
            <Complete />
            <Delete />
         </div>
      </div>
   )
}

export default Card;