let homecarde1=[
{
    name:"Mount Everest1",
    destripton:"The world's highest mountain, famous for its snowy peaks and breathtaking views. It is a dream destination for mountain climbers",
    location:"Location: Nepal / China",
    pic:"pic/homecard1.jfif"
},
{
    name:". K2 Mountain2",
    destripton:"K2 is the second-highest mountain in the world. Its sharp peaks, glaciers and beautiful surroundings make it one of Pakistan's most famous destinations.",
    location:"Location: Gilgit-Baltistan, Pakistan",
    pic:"pic/homecard2.jpg"
},
{
    name:"Matterhorn Mountain3",
    destripton:"A stunning pyramid-shaped mountain surrounded by beautiful lakes and snowy landscapes. It is one of the most recognizable mountains in Europe.",
    location:"Location: Switzerland / Italy",
    pic:"pic/homecard3.jpg"
},
{
    name:"Mount Fuji4",
    destripton:"Mount Fuji is a famous volcanic mountain with a beautiful snow-covered peak. Its natural beauty attracts visitors from around the world.",
    location:"Location: Japan",
    pic:"pic/homecard4.jfif"
},
{
    name:"Mount Kilimanjaro5",
    destripton:"Africa's highest mountain, known for its snowy summit, green forests and amazing natural scenery.",
    location:"Location: Tanzania, Africa",
    pic:"pic/homecard5.jpg"
},
{
    name:"Nanga Parbat6",
    destripton:"Nanga Parbat is the ninth-highest mountain in the world.It is famous for its massive snowy peaks and beautiful scenery.",
    location:"Location: Gilgit-Baltistan, Pakistan",
    pic:"pic/homecard5.jpg"
},
{
    name:"Lhotse Mountain7",
    destripton:"Lhotse is the fourth-highest mountain in the world. It is located near Mount Everest and is famous for its beautiful icy slopes.",
    location:"Nepal and Tibet (China)",
    pic:"pic/homecard5.jpg"
},
{
    name:"Makalu Mountain8",
    destripton:"Makalu is the fifth-highest mountain in the world. It is known for its pyramid-shaped peak and challenging climbing routes.",
    location:"Nepal and Tibet (China))",
    pic:"pic/homecard5.jpg"
}
]
document.write(`
    <div class='container'>
    <div class='row'>
    `)
    for(i=0;i<homecarde1.length;i++){
    document.write(`
        <div class='col-md-3 mt-5'>
       <div class="card"">
  <img src="${homecarde1[i].pic}" class="card-img-top"style='height:250px'w-100>
  <div class="card-body">
    <h5 class="card-title">${homecarde1[i].name}</h5>
    <p class="card-text">${homecarde1[i].location}</p>
    <p>${homecarde1[i].destripton}</p>
    <a href="https://www.pinterest.com/pin/863072716076539903/" class="btn btn-primary">Go somewhere</a>
  </div>
</div>
</div>
`)}
document.write(`<div></div>`)



