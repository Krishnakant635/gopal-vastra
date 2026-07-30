// =====================================
// ADMIN AUTHENTICATION AND LOGOUT
// =====================================

const adminSession = JSON.parse(
    localStorage.getItem("adminSession")
);

if (!adminSession || adminSession.isLoggedIn !== true) {

    window.location.replace("admin-login.html");

}

document.addEventListener("DOMContentLoaded", function () {

    const adminLogoutBtn =
        document.getElementById("adminLogoutBtn");

    if (!adminLogoutBtn) {

        console.error(
            'Admin logout button not found. Check id="adminLogoutBtn".'
        );

        return;

    }

    adminLogoutBtn.addEventListener("click", function () {

        const shouldLogout = confirm(
            "Are you sure you want to logout from Admin Panel?"
        );

        if (!shouldLogout) return;

        localStorage.removeItem("adminSession");

        window.location.replace("admin-login.html");

    });

});

// =====================================
// LOAD DATA
// =====================================

const users = JSON.parse(localStorage.getItem("users")) || [];

const orders = JSON.parse(localStorage.getItem("orders")) || [];

const totalProducts = typeof products !== "undefined" ? products.length : 0;

// =====================================
// DASHBOARD CARDS
// =====================================

document.getElementById("totalProducts").textContent = totalProducts;

document.getElementById("totalUsers").textContent = users.length;

document.getElementById("totalOrders").textContent = orders.length;

// =====================================
// TOTAL REVENUE
// =====================================

let revenue = 0;

orders.forEach(order => {

    revenue += Number(order.total) || 0;

});

document.getElementById("totalRevenue").textContent = "₹" + revenue;

// =====================================
// USERS TABLE
// =====================================

const usersTable = document.getElementById("usersTable");

function displayUsers(items = users){

    usersTable.innerHTML = "";

    if(items.length===0){

        usersTable.innerHTML = `

        <tr>

            <td colspan="4" class="empty-row">

                No Users Found

            </td>

        </tr>

        `;

        return;

    }

    items.forEach(user=>{

        usersTable.innerHTML += `

        <tr>

            <td>${user.name}</td>

            <td>${user.email}</td>

            <td>${user.phone}</td>

            <td>

                <button

                class="delete-user-btn"

                onclick="deleteUser('${user.id}')">

                Delete

                </button>

            </td>

        </tr>

        `;

    });

}

displayUsers();

// =====================================
// ORDERS TABLE
// =====================================

const ordersTable = document.getElementById("ordersTable");

function displayAdminOrders(items = orders) {

    if (!ordersTable) return;

    ordersTable.innerHTML = "";

    if (iteams.length === 0) {

        ordersTable.innerHTML = `

        <tr>

            <td colspan="4" class="empty-row">

                No Orders Found

            </td>

        </tr>

        `;

        return;

    }

    iteams
        .slice()
        .reverse()
        .forEach(order => {

            const status = String(
                order.status || "placed"
            )
            .toLowerCase()
            .trim();

            ordersTable.innerHTML += `

            <tr>

                <td>
                    ${order.orderId || "—"}
                </td>

                <td>
                    ${order.customer?.name || "—"}
                </td>

                <td>
                    ₹${Number(order.total) || 0}
                </td>

                <td>

                    <select
                        class="status-select status-${status}"
                        onchange="changeOrderStatus(
                            '${order.orderId}',
                            this.value
                        )">

                        <option
                            value="placed"
                            ${status === "placed" ? "selected" : ""}>

                            Placed

                        </option>

                        <option
                            value="packed"
                            ${status === "packed" ? "selected" : ""}>

                            Packed

                        </option>

                        <option
                            value="shipped"
                            ${status === "shipped" ? "selected" : ""}>

                            Shipped

                        </option>

                        <option
                            value="out-for-delivery"
                            ${status === "out-for-delivery" ? "selected" : ""}>

                            Out for Delivery

                        </option>

                        <option
                            value="delivered"
                            ${status === "delivered" ? "selected" : ""}>

                            Delivered

                        </option>

                        <option
                            value="cancelled"
                            ${status === "cancelled" ? "selected" : ""}>

                            Cancelled

                        </option>

                    </select>

                </td>

            </tr>

            `;

        });

}

displayAdminOrders();



// =====================================
// LOCAL STORAGE VIEWER
// =====================================

function viewStorage(key){

const viewer=document.getElementById("storageViewer");

const data=localStorage.getItem(key);

if(!data){

viewer.textContent="No data found.";

return;

}

try{

viewer.textContent=JSON.stringify(

JSON.parse(data),

null,

4

);

}catch{

viewer.textContent=data;

}

}

// =====================================
// CHANGE ORDER STATUS
// =====================================

function changeOrderStatus(orderId, newStatus) {

    const orderIndex = orders.findIndex(order => {

        return String(order.orderId) === String(orderId);

    });

    if (orderIndex === -1) {

        alert("Order not found.");

        return;

    }

    orders[orderIndex].status = newStatus;

    orders[orderIndex].statusUpdatedAt =
        new Date().toISOString();

    localStorage.setItem(
        "orders",
        JSON.stringify(orders)
    );

    alert(
        `Order status changed to ${formatAdminStatus(newStatus)}.`
    );

    displayAdminOrders();

}

function formatAdminStatus(status) {

    const statusNames = {

        placed: "Placed",
        packed: "Packed",
        shipped: "Shipped",
        "out-for-delivery": "Out for Delivery",
        delivered: "Delivered",
        cancelled: "Cancelled"

    };

    return statusNames[status] || "Placed";

}

// =====================================
// DELETE USER
// =====================================

function deleteUser(id){

    const confirmDelete = confirm(

        "Delete this user?"

    );

    if(!confirmDelete) return;

    const index = users.findIndex(user=>{

        return String(user.id)===String(id);

    });

    if(index===-1){

        alert("User not found.");

        return;

    }

    users.splice(index,1);

    localStorage.setItem(

        "users",

        JSON.stringify(users)

    );

    displayUsers();

    document.getElementById("totalUsers").textContent = users.length;

    alert("User Deleted Successfully.");

}

// =====================================
// SEARCH USERS
// =====================================

const userSearch =
    document.getElementById("userSearch");

if (userSearch) {

    userSearch.addEventListener("input", () => {

        const keyword =
            userSearch.value.toLowerCase().trim();

        const filteredUsers = users.filter(user => {

            return (
                String(user.name || "")
                    .toLowerCase()
                    .includes(keyword) ||

                String(user.email || "")
                    .toLowerCase()
                    .includes(keyword) ||

                String(user.phone || "")
                    .toLowerCase()
                    .includes(keyword)
            );

        });

        displayUsers(filteredUsers);

    });

}


// =====================================
// SEARCH ORDERS
// =====================================

const orderSearch =
    document.getElementById("orderSearch");

if (orderSearch) {

    orderSearch.addEventListener("input", () => {

        const keyword =
            orderSearch.value.toLowerCase().trim();

        const filteredOrders = orders.filter(order => {

            return (
                String(order.orderId || "")
                    .toLowerCase()
                    .includes(keyword) ||

                String(order.customer?.name || "")
                    .toLowerCase()
                    .includes(keyword) ||

                String(order.customer?.phone || "")
                    .toLowerCase()
                    .includes(keyword)
            );

        });

        displayAdminOrders(filteredOrders);

    });

}