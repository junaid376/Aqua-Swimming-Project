import React from 'react'
import { clientlist } from '../../Common/David'

const Feedback = () => {
  return (
    <div>
      <div>
      <h1>FEEDBACK</h1>
      <h1>WHATS CLIENT SAYING</h1>
      </div>

      <div className='flex gap-3 m-3 '> 
        { clientlist.map((data) =>

        {
          return(
               <div> 


            </div>

          )
          
       
        }
        )}
      </div>
    </div>
    
  )
}

export default Feedback
