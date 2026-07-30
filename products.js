// =====================================
// PRODUCTS PAGE ELEMENTS
// =====================================

const productsContainer =
    document.getElementById("productsContainer");

const productSearch =
    document.getElementById("productSearch");

const mobileProductSearch =
    document.getElementById("mobileProductSearch");

const mobileSearchToggle =
    document.getElementById("mobileSearchToggle");

const mobileSearchPanel =
    document.getElementById("mobileSearchPanel");

const navSearchInput =
    document.getElementById("navSearchInput");

const searchSuggestions =
    document.getElementById("searchSuggestions");

const sortProducts =
    document.getElementById("sortProducts");

const mobileSortProducts =
    document.getElementById("mobileSortProducts");

const mobileCategory =
    document.getElementById("mobileCategory");

const categoryButtons =
    document.querySelectorAll(".category-btn");

const categoryChips =
    document.querySelectorAll(".category-chip");

const collectionTitle =
    document.getElementById("collectionTitle");

const collectionDescription =
    document.getElementById("collectionDescription");

const breadcrumbCategory =
    document.getElementById("breadcrumbCategory");

const productsHeading =
    document.getElementById("productsHeading");

const productCount =
    document.getElementById("productCount");

const collectionImage =
    document.getElementById("collectionImage");

const viewButtons =
    document.querySelectorAll(".view-btn");

const openFilterBtn =
    document.getElementById("openFilterBtn");

const closeFilterBtn =
    document.getElementById("closeFilterBtn");

const productsSidebar =
    document.getElementById("productsSidebar");

const sidebarOverlay =
    document.getElementById("sidebarOverlay");


// =====================================
// PAGE STATE
// =====================================

let selectedCategory = "All";
let searchKeyword = "";
let selectedSort = "default";


// =====================================
// CATEGORY INFORMATION
// =====================================

const collectionInformation = {

    All: {

        title: "Divine Collection",

        heading: "All Products",

        description:
            "Explore beautifully handcrafted dresses and accessories created with devotion for Shri Laddu Gopal Ji.",

        image:
            "images/hero/yellow.jpeg"

    },

    Festival: {

        title: "Festival Collection",

        heading: "Festival Wear",

        description:
            "Beautiful premium dresses specially designed for Janmashtami, Radhashtami and other divine festivals.",

        image:
            "images/product/multi.jpeg"

    },

    "Daily Wear": {

        title: "Daily Wear Collection",

        heading: "Daily Wear",

        description:
            "Comfortable, lightweight and elegant dresses perfect for the daily seva of Shri Laddu Gopal Ji.",

        image:
            "images/product/blue.jpeg"

    },

    Special: {

        title: "Special Collection",

        heading: "Special Dresses",

        description:
            "Exclusive handcrafted dresses for celebrations, special occasions and divine shringar.",

        image:
            "images/product/purple.jpeg"

    },

    Designer: {

        title: "Designer Collection",

        heading: "Designer Dresses",

        description:
            "Premium designer dresses with beautiful embroidery, elegant finishing and unique styles.",

        image:
            "images/instagram/mahe.jpeg"

    },

    Accessories: {

        title: "Shringar Accessories",

        heading: "Accessories",

        description:
            "Complete the divine shringar with beautiful pagdi, jewellery, bansuri and decorative accessories.",

        image:
            "images/instagram/g.webp"

    },

    "New Collection": {

        title: "New Collection",

        heading: "Latest Collection",

        description:
            "Discover our latest dresses and newly added designs from Shri Gopal Vastra.",

        image:
            "images/instagram/red h.jpeg"

    }

};


// =====================================
// SAFE TEXT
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
// CLEAR OLD TOAST
// =====================================

function clearOldProductToast() {

    const toast =
        document.getElementById("toast");

    if (!toast) return;

    toast.textContent = "";
    toast.innerHTML = "";
    toast.className = "";
    toast.removeAttribute("style");

    toast.setAttribute(
        "aria-hidden",
        "true"
    );

}


// =====================================
// LOAD CATEGORY FROM URL
// =====================================

function loadCategoryFromURL() {

    const params =
        new URLSearchParams(
            window.location.search
        );

    const categoryFromURL =
        params.get("category");

    if (!categoryFromURL) {

        selectedCategory = "All";

        return;

    }

    const matchedCategory =
        Object.keys(
            collectionInformation
        ).find(category => {

            return category.toLowerCase() ===
                categoryFromURL.toLowerCase();

        });

    selectedCategory =
        matchedCategory || "All";

}


// =====================================
// UPDATE CATEGORY URL
// =====================================

function updateCategoryURL(category) {

    const currentURL =
        new URL(
            window.location.href
        );

    if (category === "All") {

        currentURL.searchParams.delete(
            "category"
        );

    } else {

        currentURL.searchParams.set(
            "category",
            category
        );

    }

    window.history.replaceState(
        {},
        "",
        currentURL
    );

}


// =====================================
// UPDATE COLLECTION CONTENT
// =====================================

function updateCollectionContent() {

    const information =
        collectionInformation[
            selectedCategory
        ] || collectionInformation.All;

    if (collectionTitle) {

        collectionTitle.textContent =
            information.title;

    }

    if (collectionDescription) {

        collectionDescription.textContent =
            information.description;

    }

    if (breadcrumbCategory) {

        breadcrumbCategory.textContent =
            information.title;

    }

    if (productsHeading) {

        productsHeading.textContent =
            information.heading;

    }

    if (collectionImage) {

        collectionImage.src =
            information.image;

        collectionImage.alt =
            information.title;

    }

    if (mobileCategory) {

        mobileCategory.value =
            selectedCategory;

    }

}


// =====================================
// UPDATE ACTIVE CATEGORY
// =====================================

function updateActiveCategory() {

    categoryButtons.forEach(button => {

        const category =
            button.dataset.category ||
            "All";

        button.classList.toggle(
            "active",
            category === selectedCategory
        );

    });

    categoryChips.forEach(chip => {

        const category =
            chip.dataset.category ||
            "All";

        chip.classList.toggle(
            "active",
            category === selectedCategory
        );

    });

}


// =====================================
// FILTER AND SORT PRODUCTS
// =====================================

function getFilteredProducts() {

    const availableProducts =
        typeof products !== "undefined" &&
        Array.isArray(products)

            ? [...products]

            : [];

    let filteredProducts =
        availableProducts;


    // New Collection filter

    if (selectedCategory === "New Collection") {

        filteredProducts =
            filteredProducts.filter(product => {

                return product.isNew === true;

            });

    } else if (selectedCategory !== "All") {

        filteredProducts =
            filteredProducts.filter(product => {

                return String(
                    product.category || ""
                ).toLowerCase() ===
                    selectedCategory.toLowerCase();

            });

    }


    // Search filter

    if (searchKeyword) {

        filteredProducts =
            filteredProducts.filter(product => {

                const searchableText = [

                    product.name,

                    product.category,

                    product.description

                ]
                    .join(" ")
                    .toLowerCase();

                return searchableText.includes(
                    searchKeyword
                );

            });

    }


    // Price low to high

    if (selectedSort === "low") {

        filteredProducts.sort(
            (first, second) => {

                return (
                    Number(first.price) || 0
                ) - (
                    Number(second.price) || 0
                );

            }
        );

    }


    // Price high to low

    else if (selectedSort === "high") {

        filteredProducts.sort(
            (first, second) => {

                return (
                    Number(second.price) || 0
                ) - (
                    Number(first.price) || 0
                );

            }
        );

    }

    return filteredProducts;

}


// =====================================
// CREATE RATING
// =====================================

function createStars(rating) {

    const roundedRating =
        Math.max(
            1,
            Math.min(
                5,
                Math.round(
                    Number(rating) || 5
                )
            )
        );

    return "⭐".repeat(
        roundedRating
    );

}


// =====================================
// CHECK WISHLIST
// =====================================

function isProductInWishlist(productId) {

    const wishlist =
        JSON.parse(
            localStorage.getItem(
                "wishlist"
            )
        ) || [];

    return wishlist.some(item => {

        return Number(item.id) ===
            Number(productId);

    });

}


// =====================================
// DISPLAY PRODUCTS
// =====================================

function displayProducts() {

    if (!productsContainer) return;

    const filteredProducts =
        getFilteredProducts();

    productsContainer.innerHTML = "";

    if (productCount) {

        const productWord =
            filteredProducts.length === 1
                ? "Product"
                : "Products";

        productCount.textContent =
            `${filteredProducts.length} ${productWord} Found`;

    }

    if (filteredProducts.length === 0) {

        productsContainer.innerHTML = `

            <div class="no-products">

                <i class="fa-solid fa-box-open"></i>

                <h2>No Products Found</h2>

                <p>
                    No product is currently available
                    in this collection.
                </p>

                <button
                    type="button"
                    onclick="showAllProducts()">

                    View All Products

                </button>

            </div>

        `;

        return;

    }

    filteredProducts.forEach(product => {

        const productId =
            Number(product.id);

        const productName =
            escapeHTML(
                product.name ||
                "Product"
            );

        const productCategory =
            escapeHTML(
                product.category ||
                "Collection"
            );

        const productImage =
            escapeHTML(
                product.image ||
                "images/logo/logo.png"
            );

        const productPrice =
            Number(
                product.price
            ) || 0;

        const wishlistActive =
            isProductInWishlist(
                productId
            );

        const newBadge =
            product.isNew === true
                ? `<span class="new-product-badge">New</span>`
                : "";

        productsContainer.insertAdjacentHTML(

            "beforeend",

            `

            <article class="product-card">

                <div class="product-image-box">

                    ${newBadge}

                    <button
                        type="button"
                        class="wishlist"
                        onclick="toggleWishlist(${productId})"
                        aria-label="Toggle ${productName} wishlist">

                        <i class="${
                            wishlistActive
                                ? "fa-solid"
                                : "fa-regular"
                        } fa-heart"></i>

                    </button>

                    <a href="review.html?id=${productId}">

                        <img
                            src="${productImage}"
                            alt="${productName}"
                            loading="lazy"
                            onerror="this.src='images/logo/logo.png'">

                    </a>

                    <span class="product-category-badge">

                        ${productCategory}

                    </span>

                </div>

                <div class="product-content">

                    <h3>

                        <a href="review.html?id=${productId}">

                            ${productName}

                        </a>

                    </h3>

                    <div class="rating">

                        ${createStars(
                            product.rating
                        )}

                    </div>

                    <div class="price">

                        ₹${productPrice}

                    </div>

                    <div class="buttons">

                        <button
                            type="button"
                            class="cart-btn"
                            onclick="addToCart(${productId})">

                            <i class="fa-solid fa-cart-shopping"></i>

                            Add To Cart

                        </button>

                        <button
                            type="button"
                            class="buy-btn"
                            onclick="window.location.href='review.html?id=${productId}'">

                            View Details

                        </button>

                    </div>

                </div>

            </article>

            `

        );

    });

}


// =====================================
// SELECT CATEGORY
// =====================================

function selectCategory(category) {

    selectedCategory =
        collectionInformation[category]
            ? category
            : "All";

    searchKeyword = "";

    if (productSearch) {

        productSearch.value = "";

    }

    if (mobileProductSearch) {

        mobileProductSearch.value = "";

    }

    updateCategoryURL(
        selectedCategory
    );

    updateCollectionContent();

    updateActiveCategory();

    displayProducts();

    closeFilterDrawer();

}


// =====================================
// CATEGORY BUTTONS
// =====================================

categoryButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            selectCategory(
                button.dataset.category ||
                "All"
            );

            const productsSection =
                document.getElementById(
                    "productsSection"
                );

            if (productsSection) {

                productsSection.scrollIntoView({

                    behavior: "smooth",

                    block: "start"

                });

            }

        }
    );

});


categoryChips.forEach(chip => {

    chip.addEventListener(
        "click",
        () => {

            selectCategory(
                chip.dataset.category ||
                "All"
            );

        }
    );

});


// =====================================
// DESKTOP PRODUCT SEARCH
// =====================================

if (productSearch) {

    productSearch.addEventListener(
        "input",
        () => {

            searchKeyword =
                productSearch.value
                    .trim()
                    .toLowerCase();

            if (mobileProductSearch) {

                mobileProductSearch.value =
                    productSearch.value;

            }

            displayProducts();

        }
    );

}


// =====================================
// MOBILE PRODUCT SEARCH
// =====================================

if (mobileProductSearch) {

    mobileProductSearch.addEventListener(
        "input",
        () => {

            searchKeyword =
                mobileProductSearch.value
                    .trim()
                    .toLowerCase();

            if (productSearch) {

                productSearch.value =
                    mobileProductSearch.value;

            }

            displayProducts();

        }
    );

}


// =====================================
// DESKTOP CATEGORY SELECT
// =====================================

if (mobileCategory) {

    mobileCategory.addEventListener(
        "change",
        () => {

            selectCategory(
                mobileCategory.value
            );

        }
    );

}


// =====================================
// DESKTOP SORTING
// =====================================

if (sortProducts) {

    sortProducts.addEventListener(
        "change",
        () => {

            selectedSort =
                sortProducts.value;

            if (mobileSortProducts) {

                mobileSortProducts.value =
                    selectedSort;

            }

            displayProducts();

        }
    );

}


// =====================================
// MOBILE SORTING
// =====================================

if (mobileSortProducts) {

    mobileSortProducts.addEventListener(
        "change",
        () => {

            selectedSort =
                mobileSortProducts.value;

            if (sortProducts) {

                sortProducts.value =
                    selectedSort;

            }

            displayProducts();

        }
    );

}


// =====================================
// SHOW ALL PRODUCTS
// =====================================

function showAllProducts() {

    selectedCategory = "All";
    searchKeyword = "";
    selectedSort = "default";

    if (productSearch) {

        productSearch.value = "";

    }

    if (mobileProductSearch) {

        mobileProductSearch.value = "";

    }

    if (sortProducts) {

        sortProducts.value =
            "default";

    }

    if (mobileSortProducts) {

        mobileSortProducts.value =
            "default";

    }

    updateCategoryURL("All");

    updateCollectionContent();

    updateActiveCategory();

    displayProducts();

    closeMobileProductSearch();

}


// =====================================
// ADD TO CART
// =====================================

function addToCart(productId) {

    const selectedProduct =
        products.find(product => {

            return Number(product.id) ===
                Number(productId);

        });

    if (!selectedProduct) {

        showMessage(
            "Product not found.",
            "error"
        );

        return;

    }

    let cart =
        JSON.parse(
            localStorage.getItem(
                "cart"
            )
        ) || [];

    const existingProduct =
        cart.find(item => {

            return Number(item.id) ===
                Number(productId);

        });

    if (existingProduct) {

        existingProduct.quantity =
            (
                Number(
                    existingProduct.quantity
                ) || 1
            ) + 1;

    } else {

        cart.push({

            ...selectedProduct,

            quantity: 1

        });

    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateNavbarCounts();

    showMessage(
        `${selectedProduct.name} added to cart.`,
        "success"
    );

}


// =====================================
// TOGGLE WISHLIST
// =====================================

function toggleWishlist(productId) {

    const selectedProduct =
        products.find(product => {

            return Number(product.id) ===
                Number(productId);

        });

    if (!selectedProduct) {

        showMessage(
            "Product not found.",
            "error"
        );

        return;

    }

    let wishlist =
        JSON.parse(
            localStorage.getItem(
                "wishlist"
            )
        ) || [];

    const alreadyAdded =
        wishlist.some(item => {

            return Number(item.id) ===
                Number(productId);

        });

    if (alreadyAdded) {

        wishlist =
            wishlist.filter(item => {

                return Number(item.id) !==
                    Number(productId);

            });

        showMessage(
            "Removed from wishlist.",
            "warning"
        );

    } else {

        wishlist.push(
            selectedProduct
        );

        showMessage(
            "Added to wishlist.",
            "success"
        );

    }

    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );

    updateNavbarCounts();

    displayProducts();

}


// =====================================
// UPDATE NAVBAR COUNTS
// =====================================

function updateNavbarCounts() {

    const cart =
        JSON.parse(
            localStorage.getItem(
                "cart"
            )
        ) || [];

    const wishlist =
        JSON.parse(
            localStorage.getItem(
                "wishlist"
            )
        ) || [];

    const cartTotal =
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
                cartTotal;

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


// =====================================
// MOBILE SEARCH TOGGLE
// =====================================

function closeMobileProductSearch() {

    if (
        !mobileSearchToggle ||
        !mobileSearchPanel
    ) {

        return;

    }

    mobileSearchPanel.classList.remove(
        "active"
    );

    mobileSearchToggle.classList.remove(
        "active"
    );

    mobileSearchToggle.setAttribute(
        "aria-expanded",
        "false"
    );

    const icon =
        mobileSearchToggle.querySelector("i");

    if (icon) {

        icon.classList.remove(
            "fa-xmark"
        );

        icon.classList.add(
            "fa-magnifying-glass"
        );

    }

}


if (
    mobileSearchToggle &&
    mobileSearchPanel
) {

    mobileSearchToggle.addEventListener(
        "click",
        event => {

            event.stopPropagation();

            const isOpen =
                mobileSearchPanel.classList.toggle(
                    "active"
                );

            mobileSearchToggle.classList.toggle(
                "active",
                isOpen
            );

            mobileSearchToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            const icon =
                mobileSearchToggle.querySelector("i");

            if (icon) {

                icon.classList.toggle(
                    "fa-magnifying-glass",
                    !isOpen
                );

                icon.classList.toggle(
                    "fa-xmark",
                    isOpen
                );

            }

            if (
                isOpen &&
                mobileProductSearch
            ) {

                setTimeout(() => {

                    mobileProductSearch.focus();

                }, 200);

            }

        }
    );

}


// =====================================
// PRODUCT GRID VIEW
// =====================================

viewButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            viewButtons.forEach(item => {

                item.classList.remove(
                    "active"
                );

            });

            button.classList.add(
                "active"
            );

            const columns =
                button.dataset.columns;

            if (columns === "2") {

                productsContainer
                    ?.classList.add(
                        "two-column-view"
                    );

            } else {

                productsContainer
                    ?.classList.remove(
                        "two-column-view"
                    );

            }

        }
    );

});


// =====================================
// MOBILE FILTER DRAWER
// =====================================

function openFilterDrawer() {

    if (productsSidebar) {

        productsSidebar.classList.add(
            "show"
        );

    }

    if (sidebarOverlay) {

        sidebarOverlay.classList.add(
            "show"
        );

    }

    document.body.style.overflow =
        "hidden";

}


function closeFilterDrawer() {

    if (productsSidebar) {

        productsSidebar.classList.remove(
            "show"
        );

    }

    if (sidebarOverlay) {

        sidebarOverlay.classList.remove(
            "show"
        );

    }

    document.body.style.overflow =
        "";

}


if (openFilterBtn) {

    openFilterBtn.addEventListener(
        "click",
        openFilterDrawer
    );

}


if (closeFilterBtn) {

    closeFilterBtn.addEventListener(
        "click",
        closeFilterDrawer
    );

}


if (sidebarOverlay) {

    sidebarOverlay.addEventListener(
        "click",
        closeFilterDrawer
    );

}


document.addEventListener(
    "keydown",
    event => {

        if (event.key === "Escape") {

            closeFilterDrawer();

            closeMobileProductSearch();

        }

    }
);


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


// =====================================
// INITIAL LOAD
// =====================================

clearOldProductToast();

loadCategoryFromURL();

updateCollectionContent();

updateActiveCategory();

displayProducts();

updateNavbarCounts();