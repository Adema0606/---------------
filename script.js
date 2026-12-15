let products = [
    { id: 1, name: "Фигурка Микки Мауса", price: 1290, category: "heroes", categoryName: "Герои" },
    { id: 2, name: "Фигурка Дональда Дака", price: 1190, category: "heroes", categoryName: "Герои" },
    { id: 3, name: "Фигурка Питера Пэна", price: 1390, category: "heroes", categoryName: "Герои" },
    { id: 4, name: "Плюшевый Винни-Пух", price: 1790, category: "heroes", categoryName: "Герои" },
    { id: 5, name: "Фигурка Симбы «Король Лев»", price: 1590, category: "heroes", categoryName: "Герои" },
    { id: 6, name: "Фигурка Аладдина", price: 1490, category: "heroes", categoryName: "Герои" },
    { id: 7, name: "Настольная игра «История игрушек: Путешествие»", price: 1590, category: "heroes", categoryName: "Герои" },

    { id: 8, name: "Фигурка Урсулы «Русалочка»", price: 1790, category: "villains", categoryName: "Злодеи" },
    { id: 9, name: "Фигурка Малефисенты", price: 1990, category: "villains", categoryName: "Злодеи" },
    { id: 10, name: "Фигурка Круэллы де Виль", price: 1690, category: "villains", categoryName: "Злодеи" },
    { id: 11, name: "Фигурка Джафара", price: 1890, category: "villains", categoryName: "Злодеи" },
    { id: 12, name: "Фигурка Капитана Крюка", price: 1590, category: "villains", categoryName: "Злодеи" },
    { id: 13, name: "Фигурка Скар «Король Лев»", price: 1790, category: "villains", categoryName: "Злодеи" },

    { id: 14, name: "Кукла Эльза «Холодное сердце»", price: 2490, category: "princesses", categoryName: "Принцессы" },
    { id: 15, name: "Кукла Ариэль «Русалочка»", price: 2290, category: "princesses", categoryName: "Принцессы" },
    { id: 16, name: "Кукла Белоснежка с зеркалом", price: 2190, category: "princesses", categoryName: "Принцессы" },
    { id: 17, name: "Кукла Золушка в бальном платье", price: 2390, category: "princesses", categoryName: "Принцессы" },
    { id: 18, name: "Кукла Рапунцель с длинными волосами", price: 2590, category: "princesses", categoryName: "Принцессы" },
    { id: 19, name: "Кукла Жасмин «Аладдин»", price: 2290, category: "princesses", categoryName: "Принцессы" },
    { id: 20, name: "Кукла Бель «Красавица и Чудовище»", price: 2500, category: "princesses", categoryName: "Принцессы" },
    { id: 21, name: "Конструктор «Замок Эльзы»", price: 2990, category: "princesses", categoryName: "Принцессы" },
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