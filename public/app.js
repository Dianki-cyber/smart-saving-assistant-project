// Завантажуємо транзакції з сервера
fetch('/api/transactions')
    .then(response => response.json())
    .then(transactions => {
        const list = document.getElementById('transaction-list');
        
        transactions.forEach(transaction => {
            const item = document.createElement('li');
            item.textContent = `${transaction.name} — $${transaction.amount}`;
            list.appendChild(item);
        });
    });
