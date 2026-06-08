
let allProducts = [];
let filteredProducts = [];
let currentPage = 1;
const productsPerPage = 3;

const productsContainer = document.getElementById('products-container');
const categoryFilters = document.getElementById('category-filters');
const paginationContainer = document.getElementById('pagination-container');


async function fetchProducts() {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        allProducts = await response.json();
        filteredProducts = allProducts; 
        
        setupCategories();
        renderPage();
    } catch (error) {
        console.error("მონაცემების წამოღება ჩაიშალა:", error);
        productsContainer.innerHTML = "<p>შეცდომა მონაცემების ჩატვირთვისას.</p>";
    }
}

function setupCategories() {
    
    const categories = ['all', ...new Set(allProducts.map(p => p.category))];
    
    categoryFilters.innerHTML = ''; 
    
    categories.forEach(category => {
        const button = document.createElement('button');
        button.className = `btn ${category === 'all' ? 'active' : ''}`;
        button.innerText = category.toUpperCase();
        button.setAttribute('data-category', category);
        button.onclick = () => filterCategory(category);
        categoryFilters.appendChild(button);
    });
}


function filterCategory(category) {
   
    document.querySelectorAll('#category-filters .btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-category="${category}"]`).classList.add('active');

  
    if (category === 'all') {
        filteredProducts = allProducts;
    } else {
        filteredProducts = allProducts.filter(p => p.category === category);
    }

    currentPage = 1;
    renderPage();
}


function renderPage() {
    productsContainer.innerHTML = '';
    
    
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const productsToDisplay = filteredProducts.slice(startIndex, endIndex);

  
    if (productsToDisplay.length === 0) {
        productsContainer.innerHTML = "<p>ამ კატეგორიაში პროდუქტები არ მოიძებნა.</p>";
        paginationContainer.innerHTML = '';
        return;
    }

    
    productsToDisplay.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p><strong>$${product.price}</strong></p>
        `;
        productsContainer.appendChild(card);
    });

    renderPagination();
}


function renderPagination() {
    paginationContainer.innerHTML = '';
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

    if (totalPages <= 1) return; 

    for (let i = 1; i <= totalPages; i++) {
        const button = document.createElement('button');
        button.className = `btn ${i === currentPage ? 'active' : ''}`;
        button.innerText = i;
        button.onclick = () => {
            currentPage = i;
            renderPage();
            window.scrollTo({ top: 0, behavior: 'smooth' }); 
        };
        paginationContainer.appendChild(button);
    }
}


fetchProducts();