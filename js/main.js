let recipesGrid = document.getElementById("recipes-grid");
let btnAreas = document.getElementById("btnAreas");
let CategoriesGrid = document.getElementById("categories-grid");
let btnAllRecipes = document.querySelector(".btnAllRecipes");
let recipeCard = document.querySelector(".recipeCard");
let searchInput = document.getElementById("search-input");
let mealDetails = document.getElementById("meal-details");
let allSection = document.getElementById("allSection");
let heroSection = document.getElementById("hh");
let Ingredients = document.getElementById("Ingredients");
let Instructions = document.getElementById("Instructions");
let videoSection = document.getElementById("videoSection");
let backToMealsBtn = document.getElementById("back-to-meals-btn");
let foodLog = document.getElementById("foodLog");
let productScanner = document.getElementById("productScanner");
let foodLogSection = document.getElementById("foodlog-section");
let productsSection = document.getElementById("products-section");
let allSections = document.getElementById("Meals&Recipes");
let DisplayProduct = document.getElementById("DisplayProduct");
let nutritionFacts = document.getElementById("nutritionFacts");
let barcodeInput = document.getElementById("barcode-input");
let lookupBarcodeBtn = document.getElementById("lookup-barcode-btn");
let searchProductBtn = document.getElementById("search-product-btn");
let productSearchInput = document.getElementById("product-search-input");
let modelShow = document.getElementById("model-show");
let AllRecipes = null;
let currentRecipe = null;
let logMealBtn = document.getElementById("log-meal-btn")
let logMealModal = document.getElementById("log-meal-modal")
let categoryButtons = document.querySelectorAll(".font-semibold");
let nutriButtons = document.querySelectorAll(".nutri-score-filter");





async function searchRecipes(query) {
  let url = `https://nutriplan-api.vercel.app/api/meals/search?q=${query}&limit=25`;
  let response = await fetch(url);
  let data = await response.json();
  putData(data.results);
}


async function searchById(query) {
  let url = `https://nutriplan-api.vercel.app/api/products/barcode/${query}`;
  let response = await fetch(url);
  let data = await response.json();
  console.log(data.result);
  displayProductBYId(data.result);

}

async function searchByName(query) {

  let url = `https://nutriplan-api.vercel.app/api/products/search?q=${query}&page=1&limit=1000`;
  let response = await fetch(url);
  let data = await response.json();

  displayProduct(data.results);
  let filterPro = data.results;
  filterPr(filterPro);

}



async function getRecipesGrid(categoryName, areaName) {
  let url;

  if (categoryName) {
    url = `https://nutriplan-api.vercel.app/api/meals/filter?category=${categoryName}&page=1&limit=25`;
  }
  else if (areaName) {
    url = `https://nutriplan-api.vercel.app/api/meals/filter?area=${areaName}&limit=25`;
  }
  else if (AllRecipes) {
    url = "https://nutriplan-api.vercel.app/api/meals/search?q=chicken&page=1&limit=25";
  }
  else {
    url = "https://nutriplan-api.vercel.app/api/meals/search?q=chicken&page=1&limit=25";
  }

  let response = await fetch(url);

  if (response.ok) {
    let data = await response.json();
    putData(data.results);



  }
}


function putData(data) {
  var box = '';

  for (var i = 0; i < data.length; i++) {
    box += `
        <div class="recipe-card   bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group" data-id="${data[i].id}"  data-thumbnail="${data[i].thumbnail}">
            <div class="relative h-48 overflow-hidden">
                <img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    src="${data[i].thumbnail}" loading="lazy" />
                <div class="absolute bottom-3 left-3 flex gap-2">
                    <span class="px-2 py-1 bg-white/90 text-xs font-semibold rounded-full text-gray-700">
                        ${data[i].category}
                    </span>
                    <span class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">
                        ${data[i].area}
                    </span>
                </div>
            </div>
            <div class="p-4">
                <h3 class="text-base font-bold text-gray-900 mb-1">
                    ${data[i].name}
                </h3>
                <p class="text-xs text-gray-600 mb-3">
                     ${data[i].instructions.join(" ").split(" ", 20).join(" ")}
                </p>
            </div>
        </div>`;
  }

  recipesGrid.innerHTML = box;

}










async function getAreas() {
  let response = await fetch(
    "https://nutriplan-api.vercel.app/api/meals/areas"
  );

  if (response.ok) {
    let data = await response.json();
    console.log(data.results);
    putAreaS(data.results)
  }
}

function putAreaS(data) {
  var box = '';

  for (var i = 0; i <= 9; i++) {
    box += `
        <button
            class="px-4 py-2 bg-gray-100 text-gray-700  btn-name  rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all">
           ${data[i].name}
          </button>`;
  }

  btnAreas.innerHTML = box;

}





async function getCategories() {
  let response = await fetch(
    "https://nutriplan-api.vercel.app/api/meals/categories"
  );

  if (response.ok) {
    let data = await response.json();
    console.log(data.results);
    putGetCategories(data.results)
  }
}

function putGetCategories(data) {
  var box = '';

  for (var i = 0; i <= 11; i++) {
    box += `
        <div
            class="category-card bg-gradient-to-br category-name from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
            data-category="">
            <div class="flex items-center gap-2.5">
              <div
                class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                <i class="fa-solid fa-drumstick-bite"></i>
              </div>
              <div>
                <h3 class="text-sm font-bold   text-gray-900">
                 ${data[i].name}
                </h3>
              </div>
            </div>
          </div>
       `

  }

  CategoriesGrid.innerHTML = box;

}




async function secHero(query) {
  let url = `https://nutriplan-api.vercel.app/api/meals/${query}`;
  let response = await fetch(url);
  let data = await response.json();
  displayHero(data.result)
  displayIngredients(data.result.ingredients)
  displayInstructions(data.result.instructions)
  await displayVideoSection(data.result)
  currentRecipe = data.result;
  console.log(data.result.youtube)
}





async function analyzeRecipeNutrition(recipe) {
  let body = {
    recipeName: recipe.name,
    ingredients: recipe.ingredients.map(i =>
      `${i.measure} ${i.ingredient}`
    )
  };

  let response = await fetch(
    "https://nutriplan-api.vercel.app/api/nutrition/analyze",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "ZEXg6DlQjNheL9WkWbn3fMjVwsQABLDcSq3aLvBF"
      },
      body: JSON.stringify(body)
    }
  );

  let res = await response.json();
  displayAnalyze(res.data.totalWeight, res.data.totals);
  showModel2(res.data)

}

logMealBtn.addEventListener("click", function () {
  logMealModal.classList.remove("hidden");
});






function displayAnalyze(x, y) {
  let box = "";
  box = `
   <div id="nutrition-facts-container">
                <p class="text-sm text-gray-500 mb-4">Per serving</p>

                <div class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl">
                  <p class="text-sm text-gray-600">Calories per serving</p>
                  <p class="text-4xl font-bold text-emerald-600">${y.calories}</p>
                  <p class="text-xs text-gray-500 mt-1">Total: ${x} cal</p>
                </div>

                <div class="space-y-4">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                      <span class="text-gray-700">Protein</span>
                    </div>
                    <span class="font-bold text-gray-900">${y.protein}g</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-2">
                    <div class="bg-emerald-500 h-2 rounded-full" style="width: 84%"></div>
                  </div>

                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                      <span class="text-gray-700">Carbs</span>
                    </div>
                    <span class="font-bold text-gray-900">${y.carbs}g</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-2">
                    <div class="bg-blue-500 h-2 rounded-full" style="width: 17%"></div>
                  </div>

                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                      <span class="text-gray-700">Fat</span>
                    </div>
                    <span class="font-bold text-gray-900">${y.fat}g</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-2">
                    <div class="bg-purple-500 h-2 rounded-full" style="width: 12%"></div>
                  </div>

                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                      <span class="text-gray-700">Fiber</span>
                    </div>
                    <span class="font-bold text-gray-900">${y.fiber}g</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-2">
                    <div class="bg-orange-500 h-2 rounded-full" style="width: 14%"></div>
                  </div>

                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                      <span class="text-gray-700">Sugar</span>
                    </div>
                    <span class="font-bold text-gray-900">${y.sugar}g</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-2">
                    <div class="bg-pink-500 h-2 rounded-full" style="width: 24%"></div>
                  </div>
                </div>

                <div class="mt-6 pt-6 border-t border-gray-100">
                  <h3 class="text-sm font-semibold text-gray-900 mb-3">
                   Other
                  </h3>
                  <div class="grid grid-cols-2 gap-3 text-sm">
                    <div class="flex justify-between">
                      <span class="text-gray-600">Cholesterol</span>
                      <span class="font-medium">${y.cholesterol}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-gray-600">Sodium</span>
                      <span class="font-medium">${y.sodium}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-gray-600">saturatedFat</span>
                      <span class="font-medium">${y.saturatedFat}</span>
                    </div>
                  </div>
                </div>
              </div>

  `
  nutritionFacts.innerHTML = box;
}




function displayHero(data) {
  var box = " "
  box += `
<div class="relative h-80 md:h-96">
  <img 
    src="${data.thumbnail}" 
    alt="Teriyaki Chicken Casserole" 
    class="w-full h-full object-cover" 
  />

  <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

  <div class="absolute bottom-0 left-0 right-0 p-8">
    <div class="flex items-center gap-3 mb-3">
      <span class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full">
        ${data.category}
      </span>

      <span class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full">
        ${data.area}
      </span>
    </div>

    <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
      ${data.name}
    </h1>

    <div class="flex items-center gap-6 text-white/90">
      <span class="flex items-center gap-2">
        <i class="fa-solid fa-clock"></i>
        <span>30 min</span>
      </span>

      <span class="flex items-center gap-2">
        <i class="fa-solid fa-utensils"></i>
        <span id="hero-servings">4 servings</span>
      </span>

      <span class="flex items-center gap-2">
        <i class="fa-solid fa-fire"></i>
        <span id="hero-calories">485 cal/serving</span>
      </span>
    </div>
  </div>
</div>
`;

  heroSection.innerHTML = box;
}

function displayIngredients(data) {
  var box = " "
  data.forEach(i => {
    box += `
        
              <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                  <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300" />
                  <span class="text-gray-700">
                    <span class="font-medium text-gray-900">${i.measure}</span> 
                   ${i.ingredient}
                  </span>
                </div>
                
        `
  }

  );



  Ingredients.innerHTML = box;
}



function displayInstructions(instructions) {
  let box = "";

  for (let i = 0; i < instructions.length; i++) {
    box += `
        <div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
          <div
            class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
            ${i + 1}
          </div>
          <p class="text-gray-700 leading-relaxed pt-2">
            ${instructions[i]}
          </p>
        </div>
        `;
  }

  Instructions.innerHTML = box;
}


function displayVideoSection(data) {
  let box = "";


  box += `
       <iframe src="${data.youtube} "class="absolute inset-0 w-full h-full"
                  frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowfullscreen>
                </iframe>
        `;


  videoSection.innerHTML = box;
}

for (let i = 0; i < categoryButtons.length; i++) {
  categoryButtons[i].addEventListener("click", function (e) {
    apiProduct(categoryButtons[i].textContent.trim());
  });
}

async function apiProduct(query) {
  let url = `https://nutriplan-api.vercel.app/api/products/category/${query}`;
  let response = await fetch(url);
  let data = await response.json();
  displayProduct(data.results)

}







(async function () {
  await Promise.all([
    getRecipesGrid(),
    getCategories(),
    getAreas()
  ]);

  console.log("3 APIs خلصوا");
})();



function displayProduct(data) {
  let box = "";

  for (let i = 0; i < data.length; i++) {
    let n = data[i].nutrients;

    box += `
      <div 
        class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"data-id="${data[i].barcode}">

        <div class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
          <img 
            class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
            src="${data[i].image}"
            alt="${data[i].name}"
            loading="lazy" />

          <div
            class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase">
            Nutri-Score ${data[i].nutritionGrade}
          </div>

          <div
            class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
            ${data[i].novaGroup ?? "-"}
          </div>
        </div>

        <div class="p-4">
          <p class="text-xs text-emerald-600 font-semibold mb-1 truncate">
            ${data[i].brand}
          </p>

          <h3 class="font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-emerald-600 transition-colors">
            ${data[i].name}
          </h3>

          <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">
            <span>
              <i class="fa-solid fa-fire mr-1"></i>
              ${n.calories} kcal
            </span>
            <span><i class="fa-solid fa-fire mr-1"></i>${n.calories}kcal/100g</span>
          </div>

          <div class="grid grid-cols-4 gap-1 text-center">
            <div class="bg-emerald-50 rounded p-1.5">
              <p class="text-xs font-bold text-emerald-700">${n.protein}g</p>
              <p class="text-[10px] text-gray-500">Protein</p>
            </div>

            <div class="bg-blue-50 rounded p-1.5">
              <p class="text-xs font-bold text-blue-700">${n.carbs}g</p>
              <p class="text-[10px] text-gray-500">Carbs</p>
            </div>

            <div class="bg-purple-50 rounded p-1.5">
              <p class="text-xs font-bold text-purple-700">${n.fat}g</p>
              <p class="text-[10px] text-gray-500">Fat</p>
            </div>

            <div class="bg-orange-50 rounded p-1.5">
              <p class="text-xs font-bold text-orange-700">${n.sugar}g</p>
              <p class="text-[10px] text-gray-500">Sugar</p>
            </div>
          </div>
        </div>

      </div>
    `;
  }

  DisplayProduct.innerHTML = box;
}


function displayProductBYId(data) {
  let box = "";


  let n = data.nutrients;

  box += `
      <div 
        class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group">

        <div class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
          <img 
            class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
            src="${data.image}"
            alt="${data.name}"
            loading="lazy" />

          <div
            class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase">
            Nutri-Score ${data.nutritionGrade}
          </div>

          <div
            class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
            ${data.novaGroup ?? "-"}
          </div>
        </div>

        <div class="p-4">
          <p class="text-xs text-emerald-600 font-semibold mb-1 truncate">
            ${data.brand}
          </p>

          <h3 class="font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-emerald-600 transition-colors">
            ${data.name}
          </h3>

          <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">
            <span>
              <i class="fa-solid fa-fire mr-1"></i>
              ${n.calories} kcal
            </span>
            <span><i class="fa-solid fa-fire mr-1"></i>${n.calories}kcal/100g</span>
          </div>

          <div class="grid grid-cols-4 gap-1 text-center">
            <div class="bg-emerald-50 rounded p-1.5">
              <p class="text-xs font-bold text-emerald-700">${n.protein}g</p>
              <p class="text-[10px] text-gray-500">Protein</p>
            </div>

            <div class="bg-blue-50 rounded p-1.5">
              <p class="text-xs font-bold text-blue-700">${n.carbs}g</p>
              <p class="text-[10px] text-gray-500">Carbs</p>
            </div>

            <div class="bg-purple-50 rounded p-1.5">
              <p class="text-xs font-bold text-purple-700">${n.fat}g</p>
              <p class="text-[10px] text-gray-500">Fat</p>
            </div>

            <div class="bg-orange-50 rounded p-1.5">
              <p class="text-xs font-bold text-orange-700">${n.sugar}g</p>
              <p class="text-[10px] text-gray-500">Sugar</p>
            </div>
          </div>
        </div>

      </div>
    `;

  DisplayProduct.innerHTML = box;
}




function filterPr(x) {

  for (let i = 0; i < nutriButtons.length; i++) {

    nutriButtons[i].addEventListener("click", function () {

      let grade = nutriButtons[i].getAttribute("data-grade");
      let result = [];

      if (grade === "all") {
        displayProduct(x);
        return;
      }

      for (let j = 0; j < x.length; j++) {

        if (x[j].nutritionGrade.toLowerCase() === grade) {
          result.push(x[j]);
        }

      }

      displayProduct(result);
    });
  }
}






btnAllRecipes.addEventListener("click", function (e) {
  AllRecipes = 1;
  getRecipesGrid();
})



searchInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    searchRecipes(searchInput.value.trim());
  }
});

searchProductBtn.addEventListener("click", function (e) {


  searchByName(productSearchInput.value);

});

lookupBarcodeBtn.addEventListener("click", function (e) {


  searchById(barcodeInput.value)
});


recipesGrid.addEventListener("click", async function (e) {
  let card = e.target.closest(".recipe-card");
  if (!card) return;

  let mealId = card.dataset.id;
  let thumbnail = card.dataset.thumbnail;
  mealDetails.classList.remove("hidden")
  allSection.classList.add("hidden")
  await secHero(mealId);
  analyzeRecipeNutrition(currentRecipe);


});



CategoriesGrid.addEventListener("click", function (e) {
  let el = e.target.closest(".category-name");
  if (!el) return;

  let categoryName = el.innerText.trim();

  getRecipesGrid(categoryName, null);
});



btnAreas.addEventListener("click", function (e) {
  let el = e.target.closest(".btn-name");
  if (!el) return;

  let areaName = el.innerText.trim();
  getRecipesGrid(null, areaName);
});


backToMealsBtn.addEventListener("click", function (e) {
  mealDetails.classList.add("hidden")
  allSection.classList.remove("hidden")
});


productScanner.addEventListener("click", y);


foodLog.addEventListener("click", function (e) {
  allSection.classList.add("hidden")
  productsSection.classList.add("hidden")
  foodLogSection.classList.remove("hidden")
  allSections.classList.remove("bg-emerald-50")
  allSections.classList.remove("text-emerald-700")
  mealDetails.classList.add("hidden")
  foodLog.classList.add("bg-emerald-50")
  foodLog.classList.add("text-emerald-700")
  foodLog.classList.remove("text-gray-600")
  foodLog.classList.remove("hover:bg-gray-50")
  productScanner.classList.add("hover:bg-gray-50")
  productScanner.classList.add("text-gray-600")
  productScanner.classList.remove("bg-emerald-50")
  productScanner.classList.remove("text-emerald-700")
  allSections.classList.add("hover:bg-gray-50")
  allSections.classList.add("text-gray-600")
});

allSections.addEventListener("click", x);

document.getElementById("Browse Recipes").addEventListener("click", x)
document.getElementById("Scan Product").addEventListener("click", y)


function x() {
  allSection.classList.remove("hidden")
  productsSection.classList.add("hidden")
  foodLogSection.classList.add("hidden")
  mealDetails.classList.add("hidden")
  allSections.classList.add("bg-emerald-50")
  allSections.classList.add("text-emerald-700")
  productScanner.classList.add("hover:bg-gray-50")
  productScanner.classList.add("text-gray-600")
  productScanner.classList.remove("bg-emerald-50")
  productScanner.classList.remove("text-emerald-700")
  foodLog.classList.add("hover:bg-gray-50")
  foodLog.classList.remove("bg-emerald-50")
  foodLog.classList.remove("text-emerald-700")
  foodLog.classList.add("text-gray-600")

}
function y() {
  allSection.classList.add("hidden")
  productsSection.classList.remove("hidden")
  allSections.classList.remove("bg-emerald-50")
  allSections.classList.remove("text-emerald-700")
  mealDetails.classList.add("hidden")
  foodLogSection.classList.add("hidden")
  productScanner.classList.add("bg-emerald-50")
  productScanner.classList.add("text-emerald-700")
  productScanner.classList.remove("text-gray-600")
  productScanner.classList.remove("hover:bg-gray-50")
  allSections.classList.remove("bg-emerald-50")
  allSections.classList.remove("text-emerald-700")
  foodLog.classList.add("hover:bg-gray-50")
  foodLog.classList.remove("bg-emerald-50")
  foodLog.classList.remove("text-emerald-700")
  foodLog.classList.add("text-gray-600")
  allSections.classList.add("text-gray-600")

}









DisplayProduct.addEventListener("click", function (e) {
  let card = e.target.closest(".product-card");
  if (!card) return;
  let mealId = card.dataset.id;
  searchByModel(mealId);
});

async function searchByModel(query) {
  let url = `https://nutriplan-api.vercel.app/api/products/barcode/${query}`;
  let response = await fetch(url);
  let data = await response.json();

  showModel(data.result)


}


function showModel(data) {
  let box = " "
  let n = data.nutrients;
  box = ` 
   <button  id="close-modal-btn"
            class="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-xl">
            <i class="fa-solid fa-xmark"></i>
          </button>
  
  <div class="flex gap-5 p-6 border-b">
            <img id="modalImage" src="${data.image}" class="w-15 h-15 object-contain rounded-xl bg-gray-100" alt="product" />

            <div class="flex-1">
              <p id="modalBrand" class="text-sm text-emerald-600 font-semibold">${data.brand}</p>
              <h2 id="modalName" class="text-2xl font-bold text-gray-900">${data.name}</h2>

              <div class="flex gap-3 mt-3">
                <span class="px-3 py-1 rounded-lg bg-green-100 text-green-700 font-bold text-sm">
                  Nutri-Score  <span id="modalGrade">${data.nutritionGrade}</span>
                </span>

                <span class="px-3 py-1 rounded-lg bg-orange-100 text-orange-700 font-bold text-sm">
                  NOVA  <span id="modalNova">${data.novaGroup}</span>
                </span>
              </div>
            </div>
          </div>

          <!-- Nutrition -->
 <div class="p-6">
      <h3 class="font-bold text-lg mb-4 text-gray-900">
        Nutrition Facts <span class="text-sm text-gray-500">(${n.fat})</span>
      </h3>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div class="bg-emerald-50 rounded-xl p-4 text-center">
          <p class="text-3xl font-bold text-emerald-600" id="modalCalories">${n.calories}</p>
          <p class="text-sm text-gray-600">Calories</p>
        </div>

        <div class="bg-blue-50 rounded-xl p-4 text-center">
          <p class="font-bold text-blue-700" id="modalProtein">${n.protein}</p>
          <p class="text-sm text-gray-600">Protein</p>
        </div>

        <div class="bg-purple-50 rounded-xl p-4 text-center">
          <p class="font-bold text-purple-700" id="modalCarbs">${n.carbs}</p>
          <p class="text-sm text-gray-600">Carbs</p>
        </div>

        <div class="bg-orange-50 rounded-xl p-4 text-center">
          <p class="font-bold text-orange-700" id="modalSugar">${n.sugar}</p>
          <p class="text-sm text-gray-600">Sugar</p>
        </div>
      </div>

      <!-- Action -->
      <button
        class="w-full py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition">
        <i class="fa-solid fa-plus mr-2"></i>
        Add to Food Log
      </button>
    </div>

        `
  document.getElementById("product-modal").classList.remove("hidden");
  modelShow.innerHTML = box;

  document.getElementById("close-modal-btn").addEventListener("click", closeProductModal);
}


function showModel2(data) {
  let box = " "
  let n = data.totals;
  box = ` 
     <div class="bg-white rounded-2xl p-6 max-w-md w-full mx-4">
            <div  id="im" class="flex items-center gap-4 mb-6">
              
                
              <div>
                <h3 class="text-xl font-bold text-gray-900">Log This Meal</h3>
                <p class="text-gray-500 text-sm">${data.recipeName}</p>
              </div>
            </div>
            <div class="mb-6">
              <label class="block text-sm font-semibold text-gray-700 mb-2">Number of Servings</label>
              <div class="flex items-center gap-3">
                <button id="decrease-servings"
                  class="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
                  <i class="text-gray-600" data-fa-i2svg>
                    <svg class="svg-inline--fa fa-minus" data-prefix="fas" data-icon="minus" role="img"
                      viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg>
                      <path fill="currentColor"
                        d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z">
                      </path>
                    </svg>
                  </i>
                </button>
                <input type="number" id="meal-servings" value="1" min="0.5" max="10" step="0.5"
                  class="w-20 text-center text-xl font-bold border-2 border-gray-200 rounded-lg py-2">
                <button id="increase-servings"
                  class="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
                  <i class="text-gray-600" data-fa-i2svg>
                    <svg class="svg-inline--fa fa-plus" data-prefix="fas" data-icon="plus" role="img"
                      viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg>
                      <path fill="currentColor"
                        d="M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z">
                      </path>
                    </svg>
                  </i>
                </button>
              </div>
            </div>
            <div class="bg-emerald-50 rounded-xl p-4 mb-6">
              <p class="text-sm text-gray-600 mb-2">Estimated nutrition per serving:</p>
              <div class="grid grid-cols-4 gap-2 text-center">
                <div>
                  <p class="text-lg font-bold text-emerald-600" id="modal-calories">${n.calories}g</p>
                  <p class="text-xs text-gray-500">Calories</p>
                </div>
                <div>
                  <p class="text-lg font-bold text-blue-600" id="modal-protein">${n.protein}g</p>
                  <p class="text-xs text-gray-500">Protein</p>
                </div>
                <div>
                  <p class="text-lg font-bold text-amber-600" id="modal-carbs">${n.carbs}g</p>
                  <p class="text-xs text-gray-500">Carbs</p>
                </div>
                <div>
                  <p class="text-lg font-bold text-purple-600" id="modal-fat">${n.fat}g</p>
                  <p class="text-xs text-gray-500">Fat</p>
                </div>
              </div>
            </div>
            <div class="flex gap-3">
              <button id="cancel-log-meal"
                class="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all">
                Cancel </button>
              <button id="confirm-log-meal"
                class="flex-1 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all">
                <i class="mr-2" data-fa-i2svg>
                  <svg class="svg-inline--fa fa-clipboard-list" data-prefix="fas" data-icon="clipboard-list" role="img"
                    viewBox="0 0 384 512" aria-hidden="true" data-fa-i2svg>
                    <path fill="currentColor"
                      d="M311.4 32l8.6 0c35.3 0 64 28.7 64 64l0 352c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l8.6 0C83.6 12.9 104.3 0 128 0L256 0c23.7 0 44.4 12.9 55.4 32zM248 112c13.3 0 24-10.7 24-24s-10.7-24-24-24L136 64c-13.3 0-24 10.7-24 24s10.7 24 24 24l112 0zM128 256a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm32 0c0 13.3 10.7 24 24 24l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-112 0c-13.3 0-24 10.7-24 24zm0 128c0 13.3 10.7 24 24 24l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-112 0c-13.3 0-24 10.7-24 24zM96 416a32 32 0 1 0 0-64 32 32 0 1 0 0 64z">
                    </path>
                  </svg>
                </i>
                " Log Meal "
              </button>
            </div>
          </div>
        `

  logMealModal.innerHTML = box;


}


logMealModal.addEventListener("click", function (e) {


  if (e.target.closest("#cancel-log-meal")) {
    logMealModal.classList.add("hidden");
  }


  if (e.target.closest("#confirm-log-meal")) {
    console.log("Log Meal Confirmed ✅");
    logMealModal.classList.add("hidden");
  }


  if (e.target.closest("#increase-servings")) {
    let input = document.getElementById("meal-servings");
    input.value = Number(input.value) + 1;
  }


  if (e.target.closest("#decrease-servings")) {
    let input = document.getElementById("meal-servings");
    if (Number(input.value) > 1) {
      input.value = Number(input.value) - 1;
    }
  }

});



function closeProductModal() {
  document.getElementById("product-modal").classList.add("hidden");
}
















