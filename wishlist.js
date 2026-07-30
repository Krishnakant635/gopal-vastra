let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

function toggleWishlist(id){

    const product = products.find(item => item.id === id);

    const index = wishlist.findIndex(item => item.id === id);

    if(index === -1){

        wishlist.push(product);

        alert("❤️ Added to Wishlist");

    }else{

        wishlist.splice(index,1);

        alert("❌ Removed from Wishlist");

    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    updateWishlistCount();

}

function updateWishlistCount(){

    const badge = document.querySelector(".wishlist-count");

    if(!badge) return;

    badge.innerHTML = wishlist.length;

}

updateWishlistCount();