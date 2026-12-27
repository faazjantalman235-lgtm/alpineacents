   let card=[
    ["01 / Rock","Rock climbing","Climbing natural rock faces using handholds, footholds, ropes and protection."],
    ["02 / Ice","Ice climbing","Ascending frozen waterfalls or ice-covered terrain with specialist tools and training."],
    ["03 / Alpine","Alpine climbing","A combination of rock, snow and ice travel in mountain environments."],
    ["04 / Expedition","Expedition climbing","Longer journeys that may require camps, acclimatization and detailed logistics."],
    ["05 / Trekking","Mountain trekking","Walking mountain routes ranging from easy trails to demanding high-altitude journeys."],
    ["06 / Traditional","Traditional climbing","limbers place and remove temporary protection as they progress up a route."],
]
    





document.write(`
    <div class="container">
        <div class="row g-4 justify-contant-center">
    `)

for(i=0;i<card.length;i++){
document.write(`
    <div class="col-md-4">

    <div class="card">
   <div class="card-body">
    <h6 class="card-title text-info">${card[i][0]}</h6>
    <h5 class="card-text">${card[i][1]}</h5>
    <p class="card-text">${card[i][2]}</p>

    
   </div>
 </div>
    
    
 </div>`)
}

 


document.write(`
    
     </div>
       </div>
       `)
