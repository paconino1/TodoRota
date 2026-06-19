// Mock Data for Products (Until Supabase is connected)
const mockProducts = [
    {
        id: '1',
        title: 'Licuadora Profesional Ultra 1500W',
        price: 1299,
        category: 'Electrodomésticos',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSuuf98S5LOX6ykkGaFenubtrW5wBlLtJ4k-D5_AXNCxhlnCmiJsfnNJjl7yEP9h2AHgaOGfNoJ5UKzami6vW6IARi_80lMe8H9A6owV_UM8b9wgVraYRZbMD6YtnlODU9rplNtrnzTBLWTfq2xozZmCyrZSCzBRR779VU9ku5sZ3s2wT1IPtDmO5uCdl2MXWroFRHvcxvLA7P8pwoCIcJVHdGVjsdNugQKdHR-734gCLu8eKQPitOOHly8YKFOp3BD3y_bOs8osA',
    },
    {
        id: '2',
        title: 'Camiseta Básica Algodón Premium Blanca',
        price: 299,
        category: 'Ropa',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOL9JeASKoBNQQ7_Tug4-9J-dJ2zw_BpKmW_8iqLEx4iVQl5nGmE6J8tn3hKK8DDCf28xwnEjmGgskkIwNJhxo5cc4492kxPwnCX4cuUyeUCzZGDNqG8EN59jC69hi3LtoO3sBfK9D5XA0sYZlLnd3A2kpy_G3569F5zB7Ojpy41-smAMSE52qWjCTXGyf9vT_Jv7IghCW0nw-x1Eu30dnkcPAcA3j3oE3DR-J2JXyjn32KoF07KSLCRf1qXOFCcwvmmaSqU66m-M',
    },
    {
        id: '3',
        title: 'Eau de Parfum Essentiel 100ml',
        price: 1850,
        category: 'Perfumería',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB18CVfhVsCBFQquJH72OGNnBn6THpQHhDjEB692Vky8hUI4cDDPTWKyoRrKrAJ3KEss8Qs3KXC3Ke2U3QaFPI2HrSa_p7bXsB8UPx_dqVmQAZJaDSzTybrsuhTGnUdPkEUKpYdTYmHoVJcQf8KejP_24LAPanYbRnLcTz_9VMmrGu9ukSK4uzlid25YFIflw72g4KkDrU90XU4SEwBnuGh2mN9OO0_jh1uJU7_F9H_Sgl_AwSbwtLPIrvg-9raJS0Xw17daIP9VEk',
    },
    {
        id: '4',
        title: 'Cafetera de Goteo Automática Acero Inoxidable',
        price: 890,
        category: 'Electrodomésticos',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBpyXjeWLRbrlFAW7Uz8q6q84DVQRP-P8fvBmjAeAOiKP0Be5RV_LA7ghhGekn5OMnZmFxQCw1tMRta3PUo-n-BOAsjCLsuTWp7lFTysDPEObE_EGktC8i0QKBc6QMBO7zO_HqqwTcNCWHQFJUyV0Fo5ZyOMnXaHNTUcYn3TF1V6iA2oVwPJwsWZI_oPm95GO5N2p5waPyogapEWvZRa-KXyqCeXj3gHtlDkp-cZpazHK9ShYKLmbR2Zb_14D64SrZvnSZ0JRLUMFk',
    }
];

// --- State Management (Cart) ---
let cart = JSON.parse(localStorage.getItem('todorota_cart')) || [];

function saveCart() {
    localStorage.setItem('todorota_cart', JSON.stringify(cart));
    updateCartBadge();
    renderCartModal();
}

function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    saveCart();
    showToast(`Añadido: ${product.title}`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
}

function updateCartBadge() {
    const badge = document.getElementById('cart-badge');
    if (badge) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? 'block' : 'none';
    }
}

// --- UI Rendering ---

function createProductCard(product) {
    // <article class="card relative group aspect-square">
    const article = document.createElement('article');
    article.className = 'card relative group flex flex-col h-full';

    const imgContainer = document.createElement('div');
    imgContainer.className = 'product-image-container aspect-square';
    
    const img = document.createElement('img');
    img.src = product.image;
    img.alt = product.title;
    img.className = 'object-cover';
    
    const tag = document.createElement('div');
    tag.className = 'tag';
    tag.textContent = product.category;

    imgContainer.appendChild(img);
    imgContainer.appendChild(tag);

    const infoContainer = document.createElement('div');
    infoContainer.className = 'p-md flex flex-col flex-1';

    const title = document.createElement('h3');
    title.className = 'text-body-md font-medium text-on-surface mb-xs line-clamp-2';
    title.textContent = product.title;

    const actionContainer = document.createElement('div');
    actionContainer.className = 'mt-auto pt-sm flex items-center justify-between';

    const price = document.createElement('span');
    price.className = 'text-headline-sm text-on-surface font-semibold';
    price.textContent = `$${product.price}`;

    const btn = document.createElement('button');
    btn.className = 'btn-cart-add';
    btn.setAttribute('aria-label', 'Añadir al carrito');
    btn.onclick = () => addToCart(product);

    const icon = document.createElement('span');
    icon.className = 'material-symbols-outlined text-[20px]';
    icon.textContent = 'add_shopping_cart';

    btn.appendChild(icon);

    actionContainer.appendChild(price);
    actionContainer.appendChild(btn);

    infoContainer.appendChild(title);
    infoContainer.appendChild(actionContainer);

    article.appendChild(imgContainer);
    article.appendChild(infoContainer);

    return article;
}

function renderProducts(category = null) {
    const grid = document.getElementById('products-grid');
    if (!grid) return;
    
    grid.innerHTML = ''; // Clear current products (No external user input here, so it's safe to clear)
    
    let filtered = mockProducts;
    if (category) {
        filtered = mockProducts.filter(p => p.category === category);
        document.getElementById('catalog-title').textContent = `Catálogo: ${category}`;
    } else {
        document.getElementById('catalog-title').textContent = `Productos Destacados`;
    }

    filtered.forEach(product => {
        grid.appendChild(createProductCard(product));
    });
}

// Global functions for HTML onclick
window.filterCategory = function(category) {
    renderProducts(category);
    document.getElementById('catalog').scrollIntoView({behavior: 'smooth'});
}

window.clearFilter = function() {
    renderProducts(null);
}

// --- Cart Modal ---
function initCartModal() {
    const modal = document.getElementById('cart-modal');
    const cartBtn = document.getElementById('cart-btn');
    const closeBtn = document.getElementById('close-cart-btn');

    if (!modal || !cartBtn || !closeBtn) return;

    cartBtn.onclick = () => {
        modal.style.display = 'flex';
        renderCartModal();
    };

    closeBtn.onclick = () => {
        modal.style.display = 'none';
    };

    // Close on outside click
    modal.onclick = (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    };
}

function renderCartModal() {
    const container = document.getElementById('cart-items-container');
    const totalEl = document.getElementById('cart-total');
    if (!container || !totalEl) return;

    // Clear using DOM method to avoid innerHTML for children
    while (container.firstChild) {
        container.removeChild(container.firstChild);
    }

    if (cart.length === 0) {
        const emptyMsg = document.createElement('p');
        emptyMsg.className = 'text-body-md text-on-surface-variant text-center mt-lg';
        emptyMsg.textContent = 'Tu carrito está vacío.';
        container.appendChild(emptyMsg);
        totalEl.textContent = '$0';
        return;
    }

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        
        const itemDiv = document.createElement('div');
        itemDiv.className = 'flex items-center gap-sm mb-md border-b pb-sm border-outline-variant';

        const img = document.createElement('img');
        img.src = item.image;
        img.alt = item.title;
        img.className = 'object-cover rounded';
        img.style.width = '60px';
        img.style.height = '60px';

        const info = document.createElement('div');
        info.className = 'flex-1';
        
        const title = document.createElement('h4');
        title.className = 'text-label-md font-medium line-clamp-2 text-on-surface';
        title.textContent = item.title;

        const price = document.createElement('div');
        price.className = 'text-label-sm text-on-surface-variant mt-xs';
        price.textContent = `${item.quantity} x $${item.price}`;

        info.appendChild(title);
        info.appendChild(price);

        const removeBtn = document.createElement('button');
        removeBtn.className = 'btn-icon text-error';
        removeBtn.onclick = () => removeFromCart(item.id);
        
        const icon = document.createElement('span');
        icon.className = 'material-symbols-outlined';
        icon.textContent = 'delete';
        removeBtn.appendChild(icon);

        itemDiv.appendChild(img);
        itemDiv.appendChild(info);
        itemDiv.appendChild(removeBtn);

        container.appendChild(itemDiv);
    });

    totalEl.textContent = `$${total}`;
}

// --- Toast Notifications ---
function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;

    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('hiding');
        setTimeout(() => {
            if (toast.parentNode === container) {
                container.removeChild(toast);
            }
        }, 300); // match animation duration
    }, 3000);
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    initCartModal();
    // Render products if we are on the index page
    if (document.getElementById('products-grid')) {
        renderProducts();
    }
});
