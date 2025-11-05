import React from 'react'

const App = () => {
  return (
    <>
      <div className='mx-10'>
        <h2 className='text-3xl text-center mt-10 mb-3'>TEST TAILWIND CSS</h2>
        <hr />
        <h3 className='text-2xl text-center m-3'>CARD TAILWIND</h3>

        <div className='max-w-80 border border-gray-500 bg-gray-500 rounded-3xl shadow-lg'>

          <div>
            <img className='rounded-t-3xl' src="/public/images/hot-cocoa.jpg" alt="" />
          </div>

          <div className='p-5 text-white'>
            <h5 className='mb-2 text-2xl font-bold '>BLACK CAFE</h5>
          <hr />
            <p className='mb-3 mt-3'>กาแฟอะไรสักอย่างกินแล้วตื่นมีพลัง กาแฟอะไรสักอย่างกินแล้วตื่นมีพลัง กาแฟอะไรสักอย่างกินแล้วตื่นมีพลัง</p>
          <hr />
            <p className='font-bold mb-2 mt-2 text-end text-2xl'>80 BAHT</p>

            <div className='grid'>
              <a className='font-bold border border-green-600 bg-green-600 text-center rounded-3xl py-1.5 hover:border-amber-50 hover:bg-amber-50
               hover:text-black transition' href="#">Order</a>
            </div>

          </div>
        </div>
        <p className='text-end'>&copy; Dev Watcharin Kampitak Date 5/10/2025</p>
      </div>
    </>
  )
}

export default App