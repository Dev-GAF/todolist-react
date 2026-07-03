import './styles.css'

function Complete({ onClick })
{
   return(
      <>
         <button className='complete-button' onClick={onClick}>Completar</button>
      </>
   )
}

export default Complete;