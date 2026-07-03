import './styles.css';

import Complete from '../Button/Complete/index';
import Delete from '../Button/Delete/index';

function Card({ todo, onComplete, onDelete })
{
   return(
      <div className='card'>
         <div className='description'>
            <p className={todo.completed ? 'task completed' : 'task'}>{todo.text}</p>
            <small className={todo.completed ? 'category-task completed' : 'category-task'}>{todo.category}</small>
         </div>
         <div className='buttons'>
            <Complete onClick={() => onComplete(todo.id)}/>
            <Delete onClick={() => onDelete(todo.id)}/>
         </div>
      </div>
   )
}

export default Card;