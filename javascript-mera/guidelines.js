let card=[
    ["01","Plan your route","Research distance, elevation, terrain, access rules and escape options."],
    ["02","Check the weather","Review reliable forecasts and be ready to change or cancel plans."],
    ["03","Carry suitable equipment","Choose footwear, layers, navigation, lighting, shelter and emergency gear."],
    ["04","Tell someone your plan","Share your route, expected return time and emergency arrangements."],
    ["05","Know your limits","Build experience gradually and use qualified guides or instructors."],
    ["06","Protect the environment","Leave no trace, respect wildlife and follow local conservation guidance."],
    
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
    <h5 class="card-text"style="font-weight:bold;">${card[i][1]}</h5>
    <p class="card-text">${card[i][2]}</p>

    
   </div>
 </div>
    
    
 </div>`)
}

 


document.write(`
    
     </div>
       </div>
       `)
