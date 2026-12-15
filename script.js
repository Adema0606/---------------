let products = [
    { id: 1, name: "Фигурка Микки Мауса", price: 1290, category: "heroes", categoryName: "Герои", image: "images/mickey.jpg" },
    { id: 2, name: "Фигурка Дональда Дака", price: 1190, category: "heroes", categoryName: "Герои", image: "images/donald.jpg" },
    { id: 3, name: "Фигурка Питера Пэна", price: 1390, category: "heroes", categoryName: "Герои", image: "images/peter-pan.jpg" },
    { id: 4, name: "Плюшевый Винни-Пух", price: 1790, category: "heroes", categoryName: "Герои", image: "images/winnie.jpg" },
    { id: 5, name: "Фигурка Симбы «Король Лев»", price: 1590, category: "heroes", categoryName: "Герои", image: "images/simba.jpg" },
    { id: 6, name: "Фигурка Аладдина", price: 1490, category: "heroes", categoryName: "Герои", image: "images/aladdin.jpg" },
    { id: 7, name: "Настольная игра «История игрушек: Путешествие»", price: 1590, category: "heroes", categoryName: "Герои", image: "images/woody.jpg" },

    { id: 8, name: "Фигурка Урсулы «Русалочка»", price: 1790, category: "villains", categoryName: "Злодеи", image: "images/ursula.jpg" },
    { id: 9, name: "Фигурка Малефисенты", price: 1990, category: "villains", categoryName: "Злодеи", image: "images/maleficent.jpg" },
    { id: 10, name: "Фигурка Круэллы де Виль", price: 1690, category: "villains", categoryName: "Злодеи", image: "images/cruella.jpg" },
    { id: 11, name: "Фигурка Джафара", price: 1890, category: "villains", categoryName: "Злодеи", image: "images/jafar.jpg" },
    { id: 12, name: "Фигурка Капитана Крюка", price: 1590, category: "villains", categoryName: "Злодеи", image: "images/hook.jpg" },
    { id: 13, name: "Фигурка Скар «Король Лев»", price: 1790, category: "villains", categoryName: "Злодеи", image: "images/scar.jpg" },

    { id: 14, name: "Кукла Эльза «Холодное сердце»", price: 2490, category: "princesses", categoryName: "Принцессы", image: "images/elsa.jpg" },
    { id: 15, name: "Кукла Ариэль «Русалочка»", price: 2290, category: "princesses", categoryName: "Принцессы", image: "images/ariel.jpg" },
    { id: 16, name: "Кукла Белоснежка с зеркалом", price: 2190, category: "princesses", categoryName: "Принцессы", image: "images/snow-white.jpg" },
    { id: 17, name: "Кукла Золушка в бальном платье", price: 2390, category: "princesses", categoryName: "Принцессы", image: "images/cinderella.jpg" },
    { id: 18, name: "Кукла Рапунцель с длинными волосами", price: 2590, category: "princesses", categoryName: "Принцессы", image: "images/rapunzel.jpg" },
    { id: 19, name: "Кукла Жасмин «Аладдин»", price: 2290, category: "princesses", categoryName: "Принцессы", image: "images/jasmine.jpg" },
    { id: 20, name: "Кукла Белль «Красавица и Чудовище»", price: 2390, category: "princesses", categoryName: "Принцессы", image: "images/belle.jpg" },
    { id: 21, name: "Конструктор «Замок Эльзы»", price: 2990, category: "princesses", categoryName: "Принцессы", image: "images/castle.jpg" },
];

// сетка товаров
const productsGrid = document.getElementById('productsGrid');
// поиск
const searchInput = document.getElementById('searchInput');
// фильтр цены
const minPriceInput = document.getElementById('minPrice');
const maxPriceInput = document.getElementById('maxPrice');
// категории
const categoryItems = document.querySelectorAll('.category-item');
// модалка
const modal = document.getElementById('productModal');
const openModalBtn = document.getElementById('openModalBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const saveProductBtn = document.getElementById('saveProductBtn');

// тут храню выбранные категории
let selectedCategories = [];

// при клике категория выбирается или убирается
categoryItems.forEach(item => {
    item.addEventListener('click', () => {
        const cat = item.dataset.category;

        if (selectedCategories.includes(cat)) {
            selectedCategories = selectedCategories.filter(c => c !== cat);
            item.classList.remove('active');
        } else {
            selectedCategories.push(cat);
            item.classList.add('active');
        }

        renderProducts();
    });
});



// рисует карточки товаров
function renderProducts() {
    productsGrid.innerHTML = '';

    const searchTerm = searchInput.value.toLowerCase();
    const minPrice = parseFloat(minPriceInput.value) || 0;
    const maxPrice = parseFloat(maxPriceInput.value) || Infinity;

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm);
        const matchesPrice = product.price >= minPrice && product.price <= maxPrice;
        const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);

        return matchesSearch && matchesPrice && matchesCategory;
    });

    filteredProducts.forEach((product) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image-placeholder">Фото</div>
            <h4>${product.name}</h4>
            <p class="category">${product.categoryName}</p>
            <p class="price">${product.price} ₽</p>
        `;
        productsGrid.appendChild(card);
    });
}

searchInput.addEventListener('input', renderProducts);
minPriceInput.addEventListener('input', renderProducts);
maxPriceInput.addEventListener('input', renderProducts);

closeModalBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});


saveProductBtn.addEventListener('click', () => {
    const name = document.getElementById('newName').value;
    const price = document.getElementById('newPrice').value;
    const categoryValue = document.getElementById('newCategory').value;

    if (name && price) {
        // названия категорий для новых товаров
        const categoryNames = {
            "heroes": "Герои",
            "villains": "Злодеи",
            "princesses": "Принцессы"
        };

        const newProduct = {
            id: Date.now(),
            name: name,
            price: parseFloat(price),
            category: categoryValue,
            categoryName: categoryNames[categoryValue]
        };

        products.push(newProduct);
        renderProducts();

        // очищаю поля и закрываю окно
        document.getElementById('newName').value = '';
        document.getElementById('newPrice').value = '';
        modal.style.display = 'none';
    } else {
        alert('Пожалуйста, заполни название и цену!');
    }
});


renderProducts();