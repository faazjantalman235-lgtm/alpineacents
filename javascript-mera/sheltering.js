   let card=[
    ["Shelter","Mountain tentsChoose equipment appropriate to the weather, group size and trip duration.",""],
    ["Camp choice","Safe site selection","Avoid avalanche paths, rockfall zones, exposed ridges and flood-prone areas."],
    ["Leave no trace","Leave no trace","Pack out waste, protect water sources and follow local camping rules."],
]
    





document.write(`
    <div class="container">
        <div class="row">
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
