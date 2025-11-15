import React from 'react'
import { useState } from 'react'

const Object = () => {
    const [user,setUser] = useState({
  name:"ali",email:"abbaskhanr@",age:22
})
const {name,email,age}= user

const handler=()=>{
    setUser({...user,name:'ahmad',email:'ahmad@gmail.com'})
    
}
  return (
    <>
        <div className="container mx-auto text-4xl text-center mt-3">
            <h1>{name}</h1>
            <h1>{email}</h1>
            <h1>{age}</h1>
            <button onClick={handler} className="bg-black text-white rounded-md p-3">change</button>
        </div>
    </>
  )
}

export default Object