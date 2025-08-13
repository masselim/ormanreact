import React from 'react'

export const ActivetiesCard = () => {
  return (
    <>
    <div className="container text-center mx-auto my-10">
    <div className="text-title ">
      <h1 className="text-3xl font-bold">Activities</h1>
      <p className="text-gray-600">Discover the best activities in the forest</p>
    </div>
      
      <div className="cards   grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-8"
      style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}    >
        <div className="card-1 hover:scale-105 transition-transform duration-300  ">    
            <div class="max-w-sm rounded overflow-hidden shadow-lg">
            <img class="w-full" src="../src/assets/02.jpg" alt="Sunset in the mountains"></img>
            <div class="px-6 py-4">
              <div class="font-bold text-xl mb-2">The Coldest Sunset</div>
              <p class="text-gray-700 text-base">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatibus quia, nulla! Maiores et perferendis eaque, exercitationem praesentium nihil.
              </p>
              </div>  
            </div>
        </div>

        <div className="card-2  hover:scale-105 transition-transform duration-300">    
            <div class="max-w-sm rounded overflow-hidden shadow-lg ">
            <img class="w-full" src="../src/assets/03.jpg" alt="Sunset in the mountains"></img>
            <div class="px-6 py-4">
              <div class="font-bold text-xl mb-2">The Coldest Sunset</div>
              <p class="text-gray-700 text-base">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatibus quia, nulla! Maiores et perferendis eaque, exercitationem praesentium nihil.
              </p>
              </div>  
            </div>
        </div>

        <div className="card-3  hover:scale-105 transition-transform duration-300">    
            <div class="max-w-sm rounded overflow-hidden shadow-lg">
            <img class="w-full" src="../src/assets/04.jpg" alt="Sunset in the mountains"></img>
            <div class="px-6 py-4">
              <div class="font-bold text-xl mb-2">The Coldest Sunset</div>
              <p class="text-gray-700 text-base">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatibus quia, nulla! Maiores et perferendis eaque, exercitationem praesentium nihil.
              </p>
              </div>  
            </div>
        </div>
        <div className="card-4  hover:scale-105 transition-transform duration-300">    
            <div class="max-w-sm rounded overflow-hidden shadow-lg">
            <img class="w-full" src="../src/assets/3300e5ad91.jpg" alt="Sunset in the mountains"></img>
            <div class="px-6 py-4">
              <div class="font-bold text-xl mb-2">The Coldest Sunset</div>
              <p class="text-gray-700 text-base">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatibus quia, nulla! Maiores et perferendis eaque, exercitationem praesentium nihil.
              </p>
              </div>  
            </div>  
            </div>

    </div>
    </div>
</>
  )
}
