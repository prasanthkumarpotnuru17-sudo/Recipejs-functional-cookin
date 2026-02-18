const RecipeApp=(()=>{

"use strict";

// ===== DATA =====
const recipes=[
{ id:1,title:"Spaghetti",time:25,difficulty:"easy",description:"Classic pasta",ingredients:["Pasta","Egg","Cheese"],steps:["Boil water",{text:"Make sauce",substeps:["Heat oil","Add egg"]},"Mix pasta"]},
{ id:2,title:"Chicken Curry",time:45,difficulty:"medium",description:"Spicy curry",ingredients:["Chicken","Spices"],steps:["Cook chicken","Add spices","Simmer"]},
{ id:3,title:"Salad",time:10,difficulty:"easy",description:"Fresh salad",ingredients:["Tomato","Cucumber"],steps:["Cut veggies","Mix","Serve"]}
];

// ===== STATE =====
let currentFilter="all";
let currentSort="none";
let searchQuery="";
let favorites=JSON.parse(localStorage.getItem("recipeFavorites"))||[];
let debounceTimer;

// ===== DOM =====
const recipeContainer=document.querySelector("#recipe-container");
const filterButtons=document.querySelectorAll(".filter-btn");
const sortButtons=document.querySelectorAll(".sort-btn");
const searchInput=document.querySelector("#search-input");
const clearSearchBtn=document.querySelector("#clear-search");
const recipeCount=document.querySelector("#recipe-count");

// ===== RECURSION =====
const renderSteps=(steps)=>{
let html="<ol class='steps-list'>";
steps.forEach(s=>{
if(typeof s==="string"){html+=`<li>${s}</li>`}
else{
html+=`<li>${s.text}<ol class='substeps-list'>`;
s.substeps.forEach(sub=>html+=`<li>${sub}</li>`);
html+="</ol></li>";
}
});
html+="</ol>";
return html;
};

// ===== CARD =====
const createRecipeCard=(r)=>{
const fav=favorites.includes(r.id);
return `
<div class="recipe-card">
<button class="favorite-btn" data-id="${r.id}">${fav?"❤️":"🤍"}</button>
<h3>${r.title}</h3>
<p>${r.description}</p>

<button class="toggle-btn" data-id="${r.id}" data-type="steps">Steps</button>
<button class="toggle-btn" data-id="${r.id}" data-type="ingredients">Ingredients</button>

<div class="steps-container" data-id="${r.id}">
${renderSteps(r.steps)}
</div>

<div class="ingredients-container" data-id="${r.id}">
<ul>${r.ingredients.map(i=>`<li>${i}</li>`).join("")}</ul>
</div>
</div>
`;
};

// ===== FILTER + SEARCH =====
const filterBySearch=(data,q)=>{
if(!q) return data;
q=q.toLowerCase();
return data.filter(r=>
r.title.toLowerCase().includes(q)||
r.description.toLowerCase().includes(q)||
r.ingredients.some(i=>i.toLowerCase().includes(q))
);
};

const applyFilter=(data,f)=>{
if(f==="easy") return data.filter(r=>r.difficulty==="easy");
if(f==="medium") return data.filter(r=>r.difficulty==="medium");
if(f==="hard") return data.filter(r=>r.difficulty==="hard");
if(f==="quick") return data.filter(r=>r.time<=30);
if(f==="favorites") return data.filter(r=>favorites.includes(r.id));
return data;
};

const applySort=(data,s)=>{
if(s==="name") return [...data].sort((a,b)=>a.title.localeCompare(b.title));
if(s==="time") return [...data].sort((a,b)=>a.time-b.time);
return data;
};

// ===== RENDER =====
const renderRecipes=(data)=>{
recipeContainer.innerHTML=data.map(createRecipeCard).join("");
recipeCount.textContent=`Showing ${data.length} of ${recipes.length} recipes`;
};

// ===== UPDATE =====
const updateDisplay=()=>{
let result=recipes;
result=filterBySearch(result,searchQuery);
result=applyFilter(result,currentFilter);
result=applySort(result,currentSort);
renderRecipes(result);
};

// ===== FAVORITES =====
const saveFavorites=()=>localStorage.setItem("recipeFavorites",JSON.stringify(favorites));

const toggleFavorite=(id)=>{
id=parseInt(id);
favorites=favorites.includes(id)?favorites.filter(f=>f!==id):[...favorites,id];
saveFavorites();
updateDisplay();
};

// ===== EVENTS =====
recipeContainer.addEventListener("click",(e)=>{

// toggle steps / ingredients
if(e.target.classList.contains("toggle-btn")){
const id=e.target.dataset.id;
const type=e.target.dataset.type;
const el=document.querySelector(`.${type}-container[data-id="${id}"]`);
el.classList.toggle("visible");
}

// favorite click
if(e.target.classList.contains("favorite-btn")){
toggleFavorite(e.target.dataset.id);
}
});

// filters
filterButtons.forEach(btn=>btn.addEventListener("click",()=>{
currentFilter=btn.dataset.filter;
filterButtons.forEach(b=>b.classList.remove("active"));
btn.classList.add("active");
updateDisplay();
}));

// sort
sortButtons.forEach(btn=>btn.addEventListener("click",()=>{
currentSort=btn.dataset.sort;
sortButtons.forEach(b=>b.classList.remove("active"));
btn.classList.add("active");
updateDisplay();
}));

// search with debounce
searchInput.addEventListener("input",(e)=>{
clearTimeout(debounceTimer);
debounceTimer=setTimeout(()=>{
searchQuery=e.target.value;
updateDisplay();
},300);
});

// clear search
clearSearchBtn.addEventListener("click",()=>{
searchInput.value="";
searchQuery="";
updateDisplay();
});

// ===== INIT =====
const init=()=>updateDisplay();

return{init};

})();

RecipeApp.init();
