   let card=[
    ["Movement","Rock, snow and mixed terrain","Learn efficient movement and route awareness with qualified instruction."],
    ["Rope systems","Knots, belaying and protection","Technical rope skills must be learned and practiced under expert supervision."],
    ["Navigation","Maps, compass and route planning","Plan routes, identify escape options and prepare for low visibility."],
    ["Teamwork","Communication and decisions","Agree on roles, turnaround times and emergency plans before leaving."],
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
