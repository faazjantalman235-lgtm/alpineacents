   let card=[
    ["Early journeys","Exploration and travel","Mountains were crossed for trade, settlement, science and spiritual journeys."],
    ["18th–19th centuries","The Alpine era","Recreational climbing and mountaineering clubs expanded, especially in the European Alps."],
    ["Modern era","Global expeditions","Improved equipment, forecasting and training changed the way climbers explore high mountains."],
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
