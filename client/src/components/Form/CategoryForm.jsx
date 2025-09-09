import React from 'react'

const CategoryForm = ({handleSubmit,value,setValue}) => {
  return (
    <> 
    <form onSubmit={handleSubmit} >
         
            <input type="text" 
            className='form-control' 
            placeholder='Enter new category'
            value={value}
            onChange={(e)=>{
              console.log(e.target.value)
              setValue(e.target.value)
            }}
                />
        
        <button type='submit' className='btn btn-primary mt-2'>Submit</button>
    </form>
    </>
  )
}

export default CategoryForm