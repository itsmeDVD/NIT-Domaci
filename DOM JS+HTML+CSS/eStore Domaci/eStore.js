const products = [
  {
    id: 1,
    name: 'Laptop',
    price: 85000,
    image: 'https://www.tehnomanija.rs/media/catalog/product/cache/8cc39aa35d22db93c1773f17c4bb14c3/1/2/1205199-1_1e77b452-f8d6-4680-ba68-77b9966bb2f3.jpeg',
  },
  {
    id: 2,
    name: 'Tablet',
    price: 40000,
    image: 'https://www.dotmarket.rs/image/catalog/feed_238/80947-150178-samsung-tablet-10-tab-s6-lite-wifi-oxford-gray-sm-p613-2022.jpg',
  },
  {
    id: 3,
    name: 'Slusalice',
    price: 12000,
    image: 'https://3gstore.rs//p/268/268598/bluetooth-slusalice-macaron-p9-crne-148198-172203-136948.png',
  },
  {
    id: 4,
    name: 'Podloga za mis',
    price: 3000,
    image: 'https://www.tehnomanija.rs/media/catalog/product/cache/8cc39aa35d22db93c1773f17c4bb14c3/1/1/1109105_000000000001109105-main-webp-580-conversion-media-format_1.webp',
  },
];

let productsContainer = document.getElementById('productsContainer');
let searchInput = document.getElementById('searchInput');
let cartItems = document.getElementById('cartItems');
let total = document.getElementById('total');
let itemsInCart = document.getElementById('itemsInCart');

let counter = 0;
let itemCounter = 0;

let render = list => {
    list.forEach(p => {
        let li = document.createElement('li');
        let img = document.createElement('img');
        
        let addBtn = document.createElement('button');
        addBtn.textContent = 'Dodaj u korpu';
        
        addBtn.addEventListener('click', () => addToCart(p));

        li.classList.toggle('product-card');
        img.src = p.image;
        
        li.textContent = `${p.name}  ${p.price}RSD`;
        li.appendChild(img);
        li.appendChild(addBtn);
        
        productsContainer.appendChild(li);
    });
}

render(products);

searchInput.addEventListener('input', () => {
  let term = searchInput.value.toLowerCase();

  let filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(term)
  );

  productsContainer.innerHTML = '';
  render(filteredProducts);
})

function addToCart(p) {
  let item = document.createElement('li');
  let delBtn = document.createElement('button');
  delBtn.textContent = 'Obrisi';
  delBtn.classList.add('delBtn');

  delBtn.addEventListener('click', () => {
    item.remove();
    counter -= p.price;
    total.textContent = counter;
    itemCounter--;
    itemsInCart.textContent = itemCounter;

  })

  item.textContent = `${p.name}`;

  itemCounter++;
  itemsInCart.textContent = itemCounter;

  counter += p.price;
  total.textContent = counter;

  item.appendChild(delBtn);
  cartItems.appendChild(item);
}
