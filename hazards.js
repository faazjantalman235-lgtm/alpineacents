  let card=[
    ["01","Avalanches","snowpack instability can be life-threatening. Obtain formal training and check local forecasts."],
    ["02","Altitude illness","Headache, nausea and unusual fatigue can be warning signs. Ascend gradually and take symptoms seriously."],
    ["03","Severe weather","Storms, wind, lightning and sudden temperature drops can rapidly change conditions."],
    ["04","Falls and rockfall","Loose terrain, ice and exposed routes demand suitable protection and judgment."],
    ["05","Hypothermia","Cold and wet conditions can impair thinking and movement. Keep dry, warm and prepared."],
    ["06","Navigation errors","Low visibility and route-finding mistakes can lead teams into dangerous terrain."],
    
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
