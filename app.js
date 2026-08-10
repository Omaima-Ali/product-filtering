const productlist = document.getElementById('product-list');
const searchInput = document.getElementById('input-category');
const categorySelect = document.getElementById('category-select');
const sortSelect = document.getElementById('sort-select');
const resultCount = document.getElementById('result-count');    

let products;
fetch('products.json')
  .then(response => response.json()) 
  .then(data=>{
    products = data;
    updateAndRender(products);
  }

  );
searchInput.addEventListener('input',updateAndRender);

categorySelect.addEventListener('change',updateAndRender);

sortSelect.addEventListener('change',updateAndRender);

function updateAndRender(){
    let search_input = searchInput.value;
    let category_select = categorySelect.value;
    let sort_select = sortSelect.value;

    let result = getFilteredProducts(products, search_input, category_select, sort_select);
    let totalCount = products.length;
    renderProducts(result);
    let filteredCount = result.length;
    resultCount.innerHTML = `Showing <strong>${filteredCount}</strong> of <strong>${totalCount}</strong> products`;


}



function renderProducts(productList){
    let html =""
    productList.forEach(item => {
        html += `<div >
                                  <p> name : ${item.name} </p>
                                  <p> price : ${item.price}</p>
                                  <p> category : ${item.category} </p>
                                  </div>`;
    })  
    productlist.innerHTML = html;   

}



function sortExpensiveProducts(productlist,direction){
   let resultdirection;
        if (direction === "ascending") {
        resultdirection = productlist.sort(function(a,b){ return a.price - b.price;});
        } else {
        resultdirection = productlist.sort(function(a,b){ return b.price - a.price;});
        }
        return resultdirection;
}



function searchProducts(productlist,searchItem){
    let lowerCaseItem = searchItem.toLowerCase();
    let itemFilter = productlist.filter(product => product.name.toLowerCase().includes(lowerCaseItem));
    return itemFilter;

}




function filterByCategory(productlist,itemCategory){
    let lowerCaseCategory = itemCategory.toLowerCase();
    if (lowerCaseCategory === "all"){
        return productlist;
    }
    
    let categoryfilter = productlist.filter(product => product.category.toLowerCase().includes(lowerCaseCategory));
    return categoryfilter;

}





function getFilteredProducts(productList, searchTerm, category, sortDirection){

        
    let resultterm = searchProducts(productList,searchTerm);
    let resultcategory= filterByCategory(resultterm,category);
    let resultdirection=  sortExpensiveProducts(resultcategory,sortDirection);
    return resultdirection;

}

