// DOM access & ES6 array utilities
document.addEventListener('DOMContentLoaded', () => {
    const items = [1, 2, 3, 4].map(x => x * 2);
    const list = document.querySelector('#item-list');
    items.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `Item: ${item}`;
        list.appendChild(li);
    });
});