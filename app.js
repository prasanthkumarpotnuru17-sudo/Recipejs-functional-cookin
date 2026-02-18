const RecipeApp = (() => {

const recipes = [
{
id:1,
title:"Spaghetti",
time:25,
difficulty:"easy",
description:"Classic pasta",
ingredients:["Pasta","Egg","Cheese","Pepper"],
steps:[
"Boil water",
{
text:"Make sauce",
substeps:["Heat oil","Add egg","Mix cheese"]
},
"Mix pasta with sauce"
]
},
{
id:2,
title:"Chicken Curry",
time:45,
difficulty:"medium",
description:"Spicy curry",
ingredients:["Chicken","Spices","Tomato"],
steps:["Cook chicken","Add spices","Simmer 20 min"]
}
];

let currentFilter="all";
let currentSort="none";

const recipeContainer=document.querySelector("#recipe-container");
const filterButtons=document.querySelectorAll(".filter-btn");
const sortButtons=document.querySelectorAll(".sort-btn");

const renderSteps=(steps)=>{
let html="<ol class='steps-list'>";
steps.forEach(step=>{
if(typeof step==="string"){
html+=`<li>${step}</li>`;
}else{
html+=`<li>${step.text}`;
html+=`<ol class='substeps-list'>`;
step.substeps.forEach(sub=>{
html+=`<li>${sub}</li>`;
});
html+="</ol></li>";
}
});
html+="</ol>";
return html;
};

const createRecipeCard=(recipe)=>{
return `
<div class="recipe-card" data-id="${recipe.id}">
<h3>${recipe.title}</h3>
<p>${recipe.description}</p>

<div class="card-actions">
<button class="toggle-btn" data-id="${recipe.id}" data-type="steps">Show Steps</button>
<button class="toggle-btn" data-id="${recipe.id}" data-type="ingredients">Show Ingredients</button>
</div>

<div class="ingredients-container" data-id="${recipe.id}">
<ul>${recipe.ingredients.map(i=>`<li>${i}</li>`).join("")}</ul>
</div>

<div class="steps-container" data-id="${recipe.id}">
${renderSteps(recipe.steps)}
</div>
</div>
`;
};

const renderRecipes=(data)=>{
recipeContainer.innerHTML=data.map(createRecipeCard).join("");
};

const applyFilter=(data,type)=>{
if(type==="easy") return data.filter(r=>r.difficulty==="easy");
if(type==="medium") return data.filter(r=>r.difficulty==="medium");
if(type==="hard") return data.filter(r=>r.difficulty==="hard");
if(type==="quick") return data.filter(r=>r.time<=30);
return data;
};

const applySort=(data,type)=>{
if(type==="name") return [...data].sort((a,b)=>a.title.localeCompare(b.title));
if(type==="time") return [...data].sort((a,b)=>a.time-b.time);
return data;
};

const updateDisplay=()=>{
let result=recipes;
result=applyFilter(result,currentFilter);
result=applySort(result,currentSort);
renderRecipes(result);
};

recipeContainer.addEventListener("click",(e)=>{
if(!e.target.classList.contains("toggle-btn")) return;

const id=e.target.dataset.id;
const type=e.target.dataset.type;

const container=document.querySelector(`.${type}-container[data-id="${id}"]`);
container.classList.toggle("visible");

e.target.textContent=container.classList.contains("visible")
?`Hide ${type}`:`Show ${type}`;
});

filterButtons.forEach(btn=>{
btn.addEventListener("click",()=>{
currentFilter=btn.dataset.filter;
filterButtons.forEach(b=>b.classList.remove("active"));
btn.classList.add("active");
updateDisplay();
});
});

sortButtons.forEach(btn=>{
btn.addEventListener("click",()=>{
currentSort=btn.dataset.sort;
sortButtons.forEach(b=>b.classList.remove("active"));
btn.classList.add("active");
updateDisplay();
});
});

const init=()=>{
updateDisplay();
};

return {init};

})();

RecipeApp.init();
