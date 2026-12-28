// About page start

let card=[
    ["Our mission","Make knowledge accessible","Help learners understand climbing styles, skills, equipment and safety."],
    ["Our values","Safety first","Promote preparation, training, teamwork and sound decisions."],
    ["Our promise","Respect nature","Encourage responsible travel and care for mountain communities and ecosystems."],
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

// About page end

