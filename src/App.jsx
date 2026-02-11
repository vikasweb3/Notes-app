import React, { useState } from 'react'

const App = () => {

  const [head, setHead] = useState("");
  const [detail, setDetail] = useState("");

  const [task, settask] = useState([]);

  const submith = (e) => {
    e.preventDefault()
    console.log("Form submitted");
    settask([...task, { head, detail }])
    console.log(task)
    setDetail('')
    setHead('')
  }

  const del = (idx)=>{
    const copytask = ([...task])
    copytask.splice(idx,1)
    settask(copytask)
  }


  return (
    <div className='h-full overflow-hidden lg:flex bg-black text-white'>
      <form onSubmit={(e) => {
        submith(e)
      }} className='flex items-start lg:w-1/2 flex-col  gap-7 bg-black text-white p-10'>
        <h1 className='font-bold text-4xl'>Add Notes</h1>
        <input value={head} onChange={(e) => {
          setHead(e.target.value)
        }} className='border-2 w-full px-5 py-5 font-medium  rounded' type="text" placeholder='Enter Notes Heading' />
        <textarea value={detail} onChange={(e) => {
          setDetail(e.target.value)
        }} className='flex flex-row items-start border-2 w-full px-5 py-3 font-medium h-40 rounded' type="text" placeholder='Write Details' />
        <button className='bg-white w-full text-black active:scale-95 font-medium  py-4 px-2 rounded '>Add Note</button>
      </form>
      <div className=' lg:w-1/2 lg:border-l-5 p-10 h-screen flex flex-col'>
        <h1 className='font-bold text-4xl'>Your Notes</h1>
        <div className='flex flex-wrap items-start justify-start overflow-y-auto h-full gap-5 mt-5'>
          {task.map((elem, idx) => {
            return <div key={idx} className='flex justify-between flex-col items-start h-55 w-50 bg-cover bg-[url(https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png)] rounded-2xl text-black px-4 py-7 '>
              <div>
                <h3 className='font-bold text-xl leading-tight'>{elem.head}</h3>
                <p className='font-medium leading-tight mt-4 text-gray-800'>{elem.detail}</p>
              </div>
              <div>
                <button onClick={()=>{
                  del(idx)
                }} className='active:scale-95 bg-red-500 rounded px-4 text-white'>Delete</button>
              </div>
            </div>

          })}
        </div>
      </div>
    </div>
  )
}

export default App

