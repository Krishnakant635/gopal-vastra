// =====================================
// GET PRODUCT FROM URL
// =====================================

const params =
    new URLSearchParams(
        window.location.search
    );

const productId =
    Number(
        params.get("id")
    );

const product =
    Array.isArray(products)
        ? products.find(item => {
            return Number(item.id) === productId;
        })
        : null;


if (!product) {

    document.body.innerHTML = `

        <div style="
            min-height:100vh;
            display:flex;
            flex-direction:column;
            align-items:center;
            justify-content:center;
            padding:20px;
            text-align:center;
            font-family:Poppins,sans-serif;
        ">

            <h1 style="
                color:#0F4C5C;
                margin-bottom:12px;
            ">
                Product Not Found
            </h1>

            <p style="
                color:#777;
                margin-bottom:22px;
            ">
                This product is currently unavailable.
            </p>

            <a
                href="products.html"
                style="
                    padding:13px 25px;
                    border-radius:6px;
                    background:#0F4C5C;
                    color:#fff;
                    text-decoration:none;
                ">

                View Collection

            </a>

        </div>

    `;

    throw new Error(
        "Product not found"
    );

}


// =====================================
// PAGE ELEMENTS
// =====================================

const productName =
    document.getElementById(
        "productName"
    );

const productPrice =
    document.getElementById(
        "productPrice"
    );

const oldProductPrice =
    document.getElementById(
        "oldProductPrice"
    );

const productDiscount =
    document.getElementById(
        "productDiscount"
    );

const productDescription =
    document.getElementById(
        "productDescription"
    );

const fullProductDescription =
    document.getElementById(
        "fullProductDescription"
    );

const productCategory =
    document.getElementById(
        "productCategory"
    );

const mainImage =
    document.getElementById(
        "mainImage"
    );

const productThumbnails =
    document.getElementById(
        "productThumbnails"
    );

const qty =
    document.getElementById(
        "qty"
    );

const plusBtn =
    document.getElementById(
        "plus"
    );

const minusBtn =
    document.getElementById(
        "minus"
    );

const addCartBtn =
    document.getElementById(
        "addCart"
    );

const buyNowBtn =
    document.getElementById(
        "buyNow"
    );

const wishlistBtn =
    document.querySelector(
        ".wishlist-btn"
    );

const whatsappOrderBtn =
    document.getElementById(
        "whatsappOrderBtn"
    );

const productRatingStars =
    document.getElementById(
        "productRatingStars"
    );

const reviewCount =
    document.getElementById(
        "reviewCount"
    );

const sizeButtons =
    document.querySelectorAll(
        ".size-btn"
    );

let selectedSize = "0";


// =====================================
// SAFE HTML
// =====================================

function escapeHTML(value) {

    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");

}


// =====================================
// LOAD PRODUCT DETAILS
// =====================================

function loadProductDetails() {

    const price =
        Number(product.price) || 0;

    const oldPrice =
        Number(product.oldPrice) ||
        Math.round(price * 1.3);

    const discount =
        oldPrice > 0
            ? Math.round(
                (
                    (oldPrice - price) /
                    oldPrice
                ) * 100
            )
            : 0;

    const description =
        product.description ||
        "Premium handmade dress prepared with devotion for Shri Laddu Gopal Ji.";

    if (productName) {

        productName.textContent =
            product.name;

    }

    if (productPrice) {

        productPrice.textContent =
            `₹${price}`;

    }

    if (oldProductPrice) {

        oldProductPrice.textContent =
            `₹${oldPrice}`;

    }

    if (productDiscount) {

        productDiscount.textContent =
            `${discount}% OFF`;

    }

    if (productDescription) {

        productDescription.textContent =
            description;

    }

    if (fullProductDescription) {

        fullProductDescription.textContent =
            description;

    }

    if (productCategory) {

        productCategory.textContent =
            `${product.category || "Premium"} Collection`;

    }

    if (mainImage) {

        mainImage.src =
            product.image ||
            "images/logo/logo.png";

        mainImage.alt =
            product.name ||
            "Product image";

    }

    document.title =
        `${product.name} | Shri Gopal Vastra`;

}

loadProductDetails();


// =====================================
// PRODUCT IMAGE GALLERY
// =====================================

function loadProductGallery() {

    if (
        !productThumbnails ||
        !mainImage
    ) {

        return;

    }

    let productImages = [];

    if (
        Array.isArray(product.images) &&
        product.images.length > 0
    ) {

        productImages =
            [...product.images];

    } else {

        productImages = [

            product.image,

            "images/product/multi.jpeg",

            "images/product/purple.jpeg",

            "images/product/blue.jpeg"

        ];

    }

    productImages =
        productImages
            .filter(Boolean)
            .filter(
                (image, index, array) => {

                    return array.indexOf(image) ===
                        index;

                }
            );

    productThumbnails.innerHTML = "";

    productImages
        .slice(0, 5)
        .forEach(
            (image, index) => {

                productThumbnails
                    .insertAdjacentHTML(

                        "beforeend",

                        `

                        <button
                            type="button"
                            class="thumbnail-btn ${
                                index === 0
                                    ? "active"
                                    : ""
                            }">

                            <img
                                src="${escapeHTML(image)}"
                                alt="${escapeHTML(product.name)} image ${index + 1}"
                                onerror="this.src='images/logo/logo.png'">

                        </button>

                        `

                    );

            }
        );

    const thumbnailButtons =
        productThumbnails.querySelectorAll(
            ".thumbnail-btn"
        );

    thumbnailButtons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                thumbnailButtons.forEach(
                    item => {

                        item.classList.remove(
                            "active"
                        );

                    }
                );

                button.classList.add(
                    "active"
                );

                const selectedImage =
                    button.querySelector("img");

                if (selectedImage) {

                    mainImage.src =
                        selectedImage.src;

                }

            }
        );

    });

}

loadProductGallery();


// =====================================
// SIZE SELECTION
// =====================================

sizeButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            sizeButtons.forEach(item => {

                item.classList.remove(
                    "active"
                );

            });

            button.classList.add(
                "active"
            );

            selectedSize =
                button.dataset.size ||
                button.textContent.trim();

            updateWhatsAppOrderLink();

        }
    );

});


// =====================================
// QUANTITY
// =====================================

if (plusBtn && qty) {

    plusBtn.addEventListener(
        "click",
        () => {

            qty.value =
                (Number(qty.value) || 1) + 1;

            updateWhatsAppOrderLink();

        }
    );

}


if (minusBtn && qty) {

    minusBtn.addEventListener(
        "click",
        () => {

            const currentQuantity =
                Number(qty.value) || 1;

            qty.value =
                currentQuantity > 1
                    ? currentQuantity - 1
                    : 1;

            updateWhatsAppOrderLink();

        }
    );

}


// =====================================
// ADD PRODUCT TO CART
// =====================================

function addProductToCart(
    redirectToCheckout = false
) {

    let cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];

    const selectedQuantity =
        Math.max(
            1,
            Number(qty?.value) || 1
        );

    const existingProduct =
        cart.find(item => {

            return (
                Number(item.id) ===
                    Number(product.id) &&
                String(item.size) ===
                    String(selectedSize)
            );

        });

    if (existingProduct) {

        existingProduct.quantity =
            (
                Number(
                    existingProduct.quantity
                ) || 1
            ) + selectedQuantity;

    } else {

        cart.push({

            ...product,

            size:selectedSize,

            quantity:selectedQuantity

        });

    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateNavbarCounts();

    if (redirectToCheckout) {

        window.location.href =
            "checkout.html";

        return;

    }

    showMessage(
        `${product.name} added to cart.`,
        "success"
    );

}


if (addCartBtn) {

    addCartBtn.addEventListener(
        "click",
        () => {

            addProductToCart(false);

        }
    );

}


if (buyNowBtn) {

    buyNowBtn.addEventListener(
        "click",
        () => {

            addProductToCart(true);

        }
    );

}


// =====================================
// WISHLIST
// =====================================

function updateWishlistButton() {

    if (!wishlistBtn) return;

    const wishlist =
        JSON.parse(
            localStorage.getItem("wishlist")
        ) || [];

    const productExists =
        wishlist.some(item => {

            return Number(item.id) ===
                Number(product.id);

        });

    wishlistBtn.innerHTML =
        productExists
            ? '<i class="fa-solid fa-heart"></i>'
            : '<i class="fa-regular fa-heart"></i>';

    wishlistBtn.classList.toggle(
        "active",
        productExists
    );

}


if (wishlistBtn) {

    wishlistBtn.addEventListener(
        "click",
        () => {

            let wishlist =
                JSON.parse(
                    localStorage.getItem(
                        "wishlist"
                    )
                ) || [];

            const productExists =
                wishlist.some(item => {

                    return Number(item.id) ===
                        Number(product.id);

                });

            if (productExists) {

                wishlist =
                    wishlist.filter(item => {

                        return Number(item.id) !==
                            Number(product.id);

                    });

                showMessage(
                    "Removed from wishlist.",
                    "warning"
                );

            } else {

                wishlist.push(product);

                showMessage(
                    "Added to wishlist.",
                    "success"
                );

            }

            localStorage.setItem(
                "wishlist",
                JSON.stringify(wishlist)
            );

            updateWishlistButton();
            updateNavbarCounts();

        }
    );

}

updateWishlistButton();


// =====================================
// WHATSAPP ORDER LINK
// =====================================

function updateWhatsAppOrderLink() {

    if (!whatsappOrderBtn) return;

    const quantity =
        Math.max(
            1,
            Number(qty?.value) || 1
        );

    const price =
        Number(product.price) || 0;

    const message =
`Namaste, mujhe ${product.name} order karna hai.

Size: ${selectedSize}
Quantity: ${quantity}
Product Price: ₹${price}
Total: ₹${price * quantity}

Product Link:
${window.location.href}`;

    whatsappOrderBtn.href =
        `https://wa.me/917351571756?text=${
            encodeURIComponent(message)
        }`;

}

updateWhatsAppOrderLink();


// =====================================
// PRODUCT REVIEWS
// =====================================

const reviewForm =
    document.getElementById(
        "reviewForm"
    );

const reviewsContainer =
    document.getElementById(
        "reviewsContainer"
    );

let reviews =
    JSON.parse(
        localStorage.getItem("reviews")
    ) || [];


function getProductReviews() {

    return reviews.filter(review => {

        return Number(review.productId) ===
            Number(product.id);

    });

}


function loadProductReviews() {

    const productReviews =
        getProductReviews();

    if (reviewsContainer) {

        reviewsContainer.innerHTML = "";

        if (
            productReviews.length === 0
        ) {

            reviewsContainer.innerHTML = `

                <div class="no-review-message">

                    <p>
                        No customer reviews yet.
                        Be the first to review this product.
                    </p>

                </div>

            `;

        } else {

            productReviews
                .slice()
                .reverse()
                .forEach(review => {

                    const reviewName =
                        String(
                            review.name ||
                            "Devotee"
                        );

                    const rating =
                        Math.max(
                            1,
                            Math.min(
                                5,
                                Number(
                                    review.rating
                                ) || 5
                            )
                        );

                    reviewsContainer
                        .insertAdjacentHTML(

                            "beforeend",

                            `

                            <article class="review-card">

                                <div class="avatar">

                                    ${escapeHTML(
                                        reviewName
                                            .charAt(0)
                                            .toUpperCase()
                                    )}

                                </div>

                                <h3>

                                    ${escapeHTML(
                                        reviewName
                                    )}

                                </h3>

                                <div>

                                    ${"⭐".repeat(
                                        rating
                                    )}

                                </div>

                                <p>

                                    ${escapeHTML(
                                        review.review ||
                                        review.message ||
                                        ""
                                    )}

                                </p>

                            </article>

                            `

                        );

                });

        }

    }

    updateProductRating(
        productReviews
    );

}


function updateProductRating(
    productReviews
) {

    if (
        productReviews.length === 0
    ) {

        const defaultRating =
            Math.max(
                1,
                Math.min(
                    5,
                    Math.round(
                        Number(
                            product.rating
                        ) || 5
                    )
                )
            );

        if (productRatingStars) {

            productRatingStars.textContent =
                "⭐".repeat(
                    defaultRating
                );

        }

        if (reviewCount) {

            reviewCount.textContent =
                "(0 Reviews)";

        }

        return;

    }

    const averageRating =
        productReviews.reduce(
            (total, review) => {

                return total +
                    (
                        Number(
                            review.rating
                        ) || 0
                    );

            },
            0
        ) / productReviews.length;

    if (productRatingStars) {

        productRatingStars.textContent =
            "⭐".repeat(
                Math.round(
                    averageRating
                )
            );

    }

    if (reviewCount) {

        reviewCount.textContent =
            `(${productReviews.length} ${
                productReviews.length === 1
                    ? "Review"
                    : "Reviews"
            })`;

    }

}


if (reviewForm) {

    reviewForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();

            const name =
                document
                    .getElementById(
                        "reviewName"
                    )
                    ?.value
                    .trim();

            const rating =
                Number(
                    document
                        .getElementById(
                            "reviewRating"
                        )
                        ?.value
                );

            const reviewText =
                document
                    .getElementById(
                        "reviewText"
                    )
                    ?.value
                    .trim();

            if (
                !name ||
                !reviewText
            ) {

                showMessage(
                    "Please enter your name and review.",
                    "error"
                );

                return;

            }

            reviews.push({

                id:Date.now(),

                productId:product.id,

                name,

                rating:
                    Math.max(
                        1,
                        Math.min(
                            5,
                            rating || 5
                        )
                    ),

                review:reviewText,

                createdAt:
                    new Date()
                        .toISOString()

            });

            localStorage.setItem(
                "reviews",
                JSON.stringify(reviews)
            );

            reviewForm.reset();

            loadProductReviews();

            showMessage(
                "Thank you for your review.",
                "success"
            );

        }
    );

}

loadProductReviews();


// =====================================
// RELATED PRODUCTS
// =====================================

const relatedProductsContainer =
    document.getElementById(
        "relatedProducts"
    );


function loadRelatedProducts() {

    if (
        !relatedProductsContainer
    ) {

        return;

    }

    relatedProductsContainer.innerHTML =
        "";

    const sameCategoryProducts =
        products.filter(item => {

            return (
                Number(item.id) !==
                    Number(product.id) &&
                String(item.category) ===
                    String(product.category)
            );

        });

    const fallbackProducts =
        products.filter(item => {

            return Number(item.id) !==
                Number(product.id);

        });

    const productsToShow =
        sameCategoryProducts.length > 0
            ? sameCategoryProducts
            : fallbackProducts;

    productsToShow
        .slice(0, 4)
        .forEach(item => {

            relatedProductsContainer
                .insertAdjacentHTML(

                    "beforeend",

                    `

                    <article class="related-card">

                        <a href="review.html?id=${item.id}">

                            <img
                                src="${escapeHTML(item.image)}"
                                alt="${escapeHTML(item.name)}"
                                loading="lazy"
                                onerror="this.src='images/logo/logo.png'">

                        </a>

                        <div class="related-content">

                            <h3>

                                ${escapeHTML(item.name)}

                            </h3>

                            <div class="price">

                                ₹${Number(item.price) || 0}

                            </div>

                            <button
                                type="button"
                                onclick="window.location.href='review.html?id=${item.id}'">

                                View Details

                            </button>

                        </div>

                    </article>

                    `

                );

        });

}

loadRelatedProducts();


// =====================================
// PRODUCT TABS
// =====================================

const tabButtons =
    document.querySelectorAll(
        ".tab-btn"
    );

const tabContents =
    document.querySelectorAll(
        ".tab-content"
    );


tabButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            tabButtons.forEach(item => {

                item.classList.remove(
                    "active"
                );

            });

            tabContents.forEach(item => {

                item.classList.remove(
                    "active"
                );

            });

            button.classList.add(
                "active"
            );

            const selectedTab =
                document.getElementById(
                    button.dataset.tab
                );

            if (selectedTab) {

                selectedTab.classList.add(
                    "active"
                );

            }

        }
    );

});


// =====================================
// LIGHTBOX
// =====================================

const lightbox =
    document.getElementById(
        "lightbox"
    );

const lightboxImage =
    document.getElementById(
        "lightboxImage"
    );

const closeLightbox =
    document.getElementById(
        "closeLightbox"
    );


function openProductLightbox() {

    if (
        !lightbox ||
        !lightboxImage ||
        !mainImage
    ) {

        return;

    }

    lightboxImage.src =
        mainImage.src;

    lightbox.style.display =
        "flex";

    document.body.style.overflow =
        "hidden";

}


if (mainImage) {

    mainImage.addEventListener(
        "click",
        openProductLightbox
    );

}


if (closeLightbox) {

    closeLightbox.addEventListener(
        "click",
        () => {

            lightbox.style.display =
                "none";

            document.body.style.overflow =
                "";

        }
    );

}


if (lightbox) {

    lightbox.addEventListener(
        "click",
        event => {

            if (
                event.target === lightbox
            ) {

                lightbox.style.display =
                    "none";

                document.body.style.overflow =
                    "";

            }

        }
    );

}


document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape" &&
            lightbox
        ) {

            lightbox.style.display =
                "none";

            document.body.style.overflow =
                "";

        }

    }
);


// =====================================
// UPDATE NAVBAR COUNTS
// =====================================

function updateNavbarCounts() {

    const cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];

    const wishlist =
        JSON.parse(
            localStorage.getItem(
                "wishlist"
            )
        ) || [];

    const cartCount =
        cart.reduce(
            (total, item) => {

                return total +
                    (
                        Number(
                            item.quantity
                        ) || 1
                    );

            },
            0
        );

    document
        .querySelectorAll(
            ".cart-count"
        )
        .forEach(element => {

            element.textContent =
                cartCount;

        });

    document
        .querySelectorAll(
            ".wishlist-count"
        )
        .forEach(element => {

            element.textContent =
                wishlist.length;

        });

}

updateNavbarCounts();


// =====================================
// TOAST MESSAGE
// =====================================

function showMessage(
    message,
    type = "success"
) {

    if (
        typeof showToast ===
        "function"
    ) {

        showToast(
            message,
            type
        );

    } else {

        alert(message);

    }

}