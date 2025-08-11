import products from "./menu.js";





function filterProducts(category) {
    const filtered = category === 'all' ? products : products.filter(item => item.category === category);
    renderProducts(filtered);
}

function scroll() {
    const element = document.querySelector('.products-container');
    const elementTop = element.getBoundingClientRect().top + window.scrollY;
    const offset = 100;
        window.scrollTo({
            top: elementTop - offset,
            behavior: "smooth"
        });
        
}
document.querySelector('.food[data-category="pizza"]').addEventListener('click', () => {
    filterProducts('pizza');
    scroll()
    
});

document.querySelector('.food[data-category="rolls"]').addEventListener('click', () => {
    filterProducts('rolls');
    scroll()
});
document.querySelector('.food[data-category="breakfasts"]').addEventListener('click', () => {
    filterProducts('breakfasts');
    scroll()
});

export function renderProducts(productsToShow) {
    const container = document.getElementById('products-container');
    container.innerHTML = '';

    productsToShow.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';

        container.innerHTML += `
        <div class="card">
            <img class="product-image" src="${product.image}" alt="картинка">
            <div class="phone">
                <p class="product-name">${product.name}</p>
                <p class="product-description">${product.description}</p>
            </div>
            <p class="product-size">${product.size}</p>
            <div class="price-buy">
                <p class="product-price">${product.price}</p>
                <button class="buy" data-product-id="${product.id}">в корзину</button>
                <p class='counter'></p>
            </div>
        </div>`
    });
    attachBuyHandlers();
}

function attachBuyHandlers() {
    const buyButtons = document.querySelectorAll('.buy');

    buyButtons.forEach(button => {
        button.addEventListener('click', () => {
            const card = button.closest('.card');
            const productId = button.dataset.productId;
            const product = products.find(p => p.id == productId);
            const counterElement = card.querySelector('.counter');

            let number = 1; 
            
            if (counterElement) {
                counterElement.innerHTML = `
                <div class="price-buy">
                    <button class="minus">-</button>
                    <p class="count">${number}</p>
                    <button class="plus">+</button>
                </div>`;

                const minusBtn = counterElement.querySelector('.minus');
                const plusBtn = counterElement.querySelector('.plus');
                const countDisplay = counterElement.querySelector('.count');
                countDisplay.style.marginLeft = '2vh';
                minusBtn.style.backgrountColor = 'white'
                minusBtn.addEventListener('click', () => {
                    if (number > 0) {
                        number--;
                        countDisplay.innerText = number;
                    } 
                    if(number == 0) {
                        counterElement.innerHTML = '';
                    }
                });

                plusBtn.addEventListener('click', () => {
                    number++;
                    countDisplay.innerText = number;
                });
            }

            
            let cartItems = JSON.parse(localStorage.getItem('cart')) || [];
            
            const existingItemIndex = cartItems.findIndex(item => item.id == product.id);
            if (existingItemIndex >= 0) {
                
                cartItems[existingItemIndex].quantity += number;
            } else {
                
                cartItems.push({ ...product, quantity: number });
            }
            localStorage.setItem('cart', JSON.stringify(cartItems));
        });
    });
}






renderProducts(products);
document.getElementById('advertising').innerHTML  = `
    <div class="advertising">fdf</div>`