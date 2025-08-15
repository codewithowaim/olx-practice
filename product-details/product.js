let productID = new URLSearchParams(window.location.search)
console.log(productID)

let id = productID.get("id")
console.log(id)
let productDetails

async function getProductDetails() {
    try {
        let productResponse = await fetch(`https://dummyjson.com/products/${id}`)
        let productJSON = await productResponse.json()
        productDetails = productJSON

    }
    catch (error) {
        console.log(error, "error")
    }
    getProductUI()
    console.log("running")
}
getProductDetails()


const productContainer = document.querySelector(".container")
function getProductUI() {
    productContainer.innerHTML = `<div class="card-wrapper">
            <div class="card">
                <!-- card left -->
                <div class="product-imgs">
                    <div class="img-display">
                        <div class="img-showcase">
                            <img src="${productDetails.thumbnail}" alt="${productDetails.title}">
                            <img src="${productDetails.images[1]}" alt="${productDetails.title}">
                            <img src="${productDetails.images[2]}" alt="${productDetails.title}">
                           
                        </div>
                    </div>
                    <div class="img-select">
                        
                        <div class="img-item">
                            <a href="#" data-id="1">
                                <img src="${productDetails.images[0]}"
                                    alt="${productDetails.title}">
                            </a>
                        </div>
                        <div class="img-item">
                            <a href="#" data-id="2">
                                <img src="${productDetails.images[1]}"
                                    alt="s${productDetails.title}">
                            </a>
                        </div>
                        <div class="img-item">
                            <a href="#" data-id="3">
                                <img src="${productDetails.images[2]}"
                                    alt="${productDetails.title}">
                            </a>
                        </div>
                        
                    </div>
                </div>
                <!-- card right -->
                <div class="product-content">
                    <h1 class="product-title">${productDetails.title}</h1>
                    <a href="#" class="product-link">visit ${productDetails.brand}</a>
                    <div class="product-rating">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star-half-alt"></i>
                        ${productDetails.rating}
                    </div>

                    <div class="product-price">
                        
                        <p class="new-price">Price: <span>${productDetails.price} (${productDetails.discountPercentage}% off)</span></p>
                    </div>

                    <div class="product-detail">
                        <h2>about this item: </h2>
                        <h4>${productDetails.brand}</h4>
                        <p>${productDetails.description}</p>
                        <ul>
                            <li>Category: <span>${productDetails.category}</span></li>
                            <li>Waranty: <span>${productDetails.warrantyInformation}</span></li>
                            <li>Available: <span>${productDetails.stock}</span></li>
                            <li>Shipping Area: <span>${productDetails.shippingInformation}</span></li>
                            <li>Shipping Fee: <span>Free</span></li>
                        </ul>
                    </div>

                    <div class="purchase-info">
                        <input type="number" min="0" value="1">
                        <button type="button" class="btn">
                            Add to Cart <i class="fas fa-shopping-cart"></i>
                        </button>
                        <button type="button" class="btn">Compare</button>
                        
                    </div>

                    <div class="social-links">
                        <p>Share At: </p>
                        <a href="#">
                            <i class="fab fa-facebook-f"></i>
                        </a>
                        <a href="#">
                            <i class="fab fa-twitter"></i>
                        </a>
                        <a href="#">
                            <i class="fab fa-instagram"></i>
                        </a>
                        <a href="#">
                            <i class="fab fa-whatsapp"></i>
                        </a>
                        <a href="#">
                            <i class="fab fa-pinterest"></i>
                        </a>
                    </div>
                </div>
                <a class="go-back-btn" href="../index.html" target="_self"><i class="fa-solid fa-arrow-left arrow"></i> previous page </a>
            </div>
        </div>`


        const imgs = document.querySelectorAll('.img-select a');
        const imgBtns = [...imgs];
        let imgId = 1;
        
        imgBtns.forEach((imgItem) => {
            imgItem.addEventListener('click', (event) => {
                event.preventDefault();
                imgId = imgItem.dataset.id;
                slideImage();
            });
        });
        
        function slideImage() {
            const displayWidth = document.querySelector('.img-showcase img:first-child').clientWidth;
        
            document.querySelector('.img-showcase').style.transform = `translateX(${- (imgId - 1) * displayWidth}px)`;
        }
        
        window.addEventListener('resize', slideImage);
}

