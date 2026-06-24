const images = [

{
title:"Forest Dreams",
category:"nature",
url:"https://images.unsplash.com/photo-1506744038136-46273834b3fb"
},

{
title:"Mountain Escape",
category:"nature",
url:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b"
},

{
title:"Digital Future",
category:"technology",
url:"https://images.unsplash.com/photo-1518770660439-4636190af475"
},

{
title:"AI Network",
category:"technology",
url:"https://images.unsplash.com/photo-1485827404703-89b55fcc595e"
},

{
title:"Modern Tower",
category:"architecture",
url:"https://images.unsplash.com/photo-1511818966892-d7d671e672a2"
},

{
title:"Urban Vision",
category:"architecture",
url:"https://images.unsplash.com/photo-1519501025264-65ba15a82390"
},

{
title:"Travel Paradise",
category:"travel",
url:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
},

{
title:"Adventure Route",
category:"travel",
url:"https://images.unsplash.com/photo-1488646953014-85cb44e25828"
}

];

const gallery =
document.getElementById("gallery");

const deletedGallery =
document.getElementById("deletedGallery");

const filterButtons =
document.querySelectorAll(".filter-btn");

const galleryTab =
document.getElementById("galleryTab");

const deletedTab =
document.getElementById("deletedTab");

const lightbox =
document.getElementById("lightbox");

const lightboxImage =
document.getElementById("lightboxImage");

const lightboxTitle =
document.getElementById("lightboxTitle");

const addImageBtn =
document.getElementById("addImageBtn");

const addImageModal =
document.getElementById("addImageModal");

const modalClose =
document.querySelector(".modal-close");

const addImageForm =
document.getElementById("addImageForm");

let currentImages = [...images];

let deletedImages = [];

let currentIndex = 0;

let currentFilter = "all";

let currentTab = "gallery";

function renderGallery(data){

gallery.innerHTML = "";

data.forEach((image,index)=>{

const card =
document.createElement("article");

card.className = "card";

card.tabIndex = 0;

card.innerHTML = `
<img
loading="lazy"
src="${image.url}"
alt="${image.title}">

<div class="card-overlay">
<button class="delete-btn" title="Delete image">🗑️</button>
</div>

<div class="card-content">

<h3 class="card-title">
${image.title}
</h3>

<p class="card-category">
${image.category}
</p>

</div>
`;

card.addEventListener("click",(e)=>{
if(!e.target.classList.contains("delete-btn")){
openLightbox(index);
}
});

const deleteBtn =
card.querySelector(".delete-btn");

deleteBtn.addEventListener("click",(e)=>{
e.stopPropagation();
deleteImage(image);
});

gallery.appendChild(card);

});
}

function renderDeletedGallery(){

deletedGallery.innerHTML = "";

if(deletedImages.length===0){
deletedGallery.innerHTML=`
<div class="empty-state">
<p>No deleted images</p>
</div>
`;
return;
}

deletedImages.forEach((image)=>{

const card =
document.createElement("article");

card.className = "card deleted-card";

card.tabIndex = 0;

card.innerHTML = `
<img
loading="lazy"
src="${image.url}"
alt="${image.title}">

<div class="card-overlay">
<div class="overlay-buttons">
<button class="restore-btn" title="Restore image">↩️ Restore</button>
<button class="permanent-delete-btn" title="Permanently delete">✕ Delete</button>
</div>
</div>

<div class="card-content">

<h3 class="card-title">
${image.title}
</h3>

<p class="card-category">
${image.category}
</p>

</div>
`;

card.addEventListener("click",(e)=>{
if(!e.target.classList.contains("restore-btn") && !e.target.classList.contains("permanent-delete-btn")){
openLightbox(deletedImages.indexOf(image));
}
});

const restoreBtn =
card.querySelector(".restore-btn");

restoreBtn.addEventListener("click",(e)=>{
e.stopPropagation();
restoreImage(image);
});

const permanentDeleteBtn =
card.querySelector(".permanent-delete-btn");

permanentDeleteBtn.addEventListener("click",(e)=>{
e.stopPropagation();
permanentlyDeleteImage(image);
});

deletedGallery.appendChild(card);

});
}

function openLightbox(index){

currentIndex = index;

lightboxImage.src =
currentImages[index].url;

lightboxTitle.textContent =
currentImages[index].title;

lightbox.classList.add("show");
}

function closeLightbox(){

lightbox.classList.remove("show");
}

function nextImage(){

currentIndex =
(currentIndex + 1)
% currentImages.length;

openLightbox(currentIndex);
}

function prevImage(){

currentIndex =
(currentIndex - 1 +
currentImages.length)
% currentImages.length;

openLightbox(currentIndex);
}

function openAddImageModal(){
addImageModal.classList.add("show");
addImageModal.setAttribute("aria-hidden","false");
}

function closeAddImageModal(){
addImageModal.classList.remove("show");
addImageModal.setAttribute("aria-hidden","true");
addImageForm.reset();
}

function addImage(title,url,category){
images.push({title,category,url});

if(currentFilter==="all"){
currentImages=[...images];
}else{
currentImages=images.filter(
img=>img.category===currentFilter
);
}

renderGallery(currentImages);
}

function deleteImage(imageToDelete){
const index=images.indexOf(imageToDelete);
if(index>-1){
images.splice(index,1);
deletedImages.push(imageToDelete);
}

if(currentFilter==="all"){
currentImages=[...images];
}else{
currentImages=images.filter(
img=>img.category===currentFilter
);
}

renderGallery(currentImages);
renderDeletedGallery();
}

function restoreImage(imageToRestore){
const index=deletedImages.indexOf(imageToRestore);
if(index>-1){
deletedImages.splice(index,1);
images.push(imageToRestore);
}

if(currentFilter==="all"){
currentImages=[...images];
}else{
currentImages=images.filter(
img=>img.category===currentFilter
);
}

renderGallery(currentImages);
renderDeletedGallery();
}

function permanentlyDeleteImage(imageToDelete){
const index=deletedImages.indexOf(imageToDelete);
if(index>-1){
deletedImages.splice(index,1);
}

renderDeletedGallery();
}

addImageBtn.addEventListener("click",
openAddImageModal
);

modalClose.addEventListener("click",
closeAddImageModal
);

addImageModal.addEventListener("click",(e)=>{
if(e.target===addImageModal){
closeAddImageModal();
}
});

addImageForm.addEventListener("submit",(e)=>{
e.preventDefault();

const title=
document.getElementById("imageTitle").value;

const url=
document.getElementById("imageUrl").value;

const category=
document.getElementById("imageCategory").value;

addImage(title,url,category);
closeAddImageModal();
});

galleryTab.addEventListener("click",()=>{
currentTab="gallery";
galleryTab.classList.add("active");
deletedTab.classList.remove("active");
gallery.classList.remove("hidden");
deletedGallery.classList.add("hidden");
filterButtons.forEach(btn=>btn.style.display="inline-block");
});

deletedTab.addEventListener("click",()=>{
currentTab="deleted";
deletedTab.classList.add("active");
galleryTab.classList.remove("active");
gallery.classList.add("hidden");
deletedGallery.classList.remove("hidden");
filterButtons.forEach(btn=>btn.style.display="none");
});

filterButtons.forEach(button=>{

button.addEventListener("click",()=>{

document
.querySelector(".active")
.classList.remove("active");

button.classList.add("active");

const filter =
button.dataset.filter;

currentFilter=filter;

currentImages =
filter === "all"
? [...images]
: images.filter(
img =>
img.category === filter
);

renderGallery(currentImages);

});

});

document
.querySelector(".close-btn")
.addEventListener(
"click",
closeLightbox
);

document
.querySelector(".next-btn")
.addEventListener(
"click",
nextImage
);

document
.querySelector(".prev-btn")
.addEventListener(
"click",
prevImage
);

document.addEventListener(
"keydown",
e=>{

if(!lightbox.classList.contains("show"))
return;

if(e.key==="Escape")
closeLightbox();

if(e.key==="ArrowRight")
nextImage();

if(e.key==="ArrowLeft")
prevImage();

}
);

renderGallery(images);

renderDeletedGallery();