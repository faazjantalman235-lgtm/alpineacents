let card=[
{
    id:1,
    name:"Mount Everest1",
    destripton:"The world's highest mountain, famous for its snowy peaks and breathtaking views. It is a dream destination for mountain climbers",
    location:"Location: Nepal / China",
    pic:"pic/gallerycard1.jfif"
},
{
    id:2,
    name:". K2 Mountain2",
    destripton:"K2 is the second-highest mountain in the world. Its sharp peaks, glaciers and beautiful surroundings make it one of Pakistan's most famous destinations.",
    location:"Location: Gilgit-Baltistan, Pakistan",
    pic:"pic/gallerycard2.jpg"
},
{
    id:3,
    name:"Matterhorn Mountain3",
    destripton:"A stunning pyramid-shaped mountain surrounded by beautiful lakes and snowy landscapes. It is one of the most recognizable mountains in Europe.",
    location:"Location: Switzerland / Italy",
    pic:"pic/gallerycard3.jpg"
},
{
    id:4,
    name:"Mount Fuji4",
    destripton:"Mount Fuji is a famous volcanic mountain with a beautiful snow-covered peak. Its natural beauty attracts visitors from around the world.",
    location:"Location: Japan",
    pic:"pic/galllerycard4.jpg"
},
{
    id:5,
    name:"Mount Kilimanjaro5",
    destripton:"Africa's highest mountain, known for its snowy summit, green forests and amazing natural scenery.",
    location:"Location: Tanzania, Africa",
    pic:"pic/gallerycard5.jpg"
},
{
    id:6,
    name:"Nanga Parbat6",
    destripton:"Nanga Parbat is the ninth-highest mountain in the world.It is famous for its massive snowy peaks and beautiful scenery.",
    location:"Location: Gilgit-Baltistan, Pakistan",
    pic:"pic/gallerycard6.jpg"
},
{
    id:7,
    name:"Lhotse Mountain7",
    destripton:"Lhotse is the fourth-highest mountain in the world. It is located near Mount Everest and is famous for its beautiful icy slopes.",
    location:"Nepal and Tibet (China)",
    pic:"pic/gallerycard7.jpg"
},
{
    id:8,
    name:"Makalu Mountain8",
    destripton:"Makalu is the fifth-highest mountain in the world. It is known for its pyramid-shaped peak and challenging climbing routes.",
    location:"Nepal and Tibet (China))",
    pic:"pic/gallerycard8.jpg"
}
]
alert(Swal.fire({ 
  title: "gallery page!",
  text: "conforms your gallery page open!",
  icon: "success"
}));
document.write(`

    <div class='container' >
    <div class='row'>
    `)
    for(i=0;i<card.length;i++){
    document.write(`
        <div class='col-md-4 mt-3'>
       <div class="card">
  <img src="${card[i].pic}" class="card-img-top"style='height:250px'>
  <div class="card-body">
    <h5 class="card-title">${card[i].name}</h5>
    <p class="card-text">${card[i].location}</p>
    <p>${card[i].destripton}</p>
    <a href="gallerydetail.html?id=${card[i].id}"class="btn btn-outline-info"> More info!</a>
  </div>
</div>
</div>
`)}
document.write(`</div></div>`)



