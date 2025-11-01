document.addEventListener('DOMContentLoaded', () => {
    const itemNameInput = document.getElementById('itemName');
    const itemPriceInput = document.getElementById('itemPrice');
    const addItemBtn = document.getElementById('addItemBtn');
    const expenseList = document.getElementById('expenseList');
    const totalAmountSpan = document.getElementById('totalAmount');

    // লোকাল স্টোরেজ থেকে ডেটা লোড করার ফাংশন
    function loadExpenses() {
        const expenses = JSON.parse(localStorage.getItem('monthlyExpenses')) || [];
        expenses.forEach(expense => renderExpense(expense));
        updateTotal();
    }

    // লোকাল স্টোরেজে ডেটা সেভ করার ফাংশন
    function saveExpenses(expenses) {
        localStorage.setItem('monthlyExpenses', JSON.stringify(expenses));
    }

    // মোট খরচ আপডেট করার ফাংশন
    function updateTotal() {
        const expenses = JSON.parse(localStorage.getItem('monthlyExpenses')) || [];
        const total = expenses.reduce((sum, expense) => sum + parseFloat(expense.price), 0);
        totalAmountSpan.textContent = total.toFixed(2) + ' ৳';
    }

    // নতুন খরচ যোগ করার ফাংশন
    function addExpense() {
        const name = itemNameInput.value.trim();
        const price = parseFloat(itemPriceInput.value);

        if (name === '' || isNaN(price) || price <= 0) {
            alert('দয়া করে সঠিক আইটেম নাম ও পরিমাণ লিখুন।');
            return;
        }

        const newExpense = { name, price };
        
        // লোকাল স্টোরেজ আপডেট করা
        const expenses = JSON.parse(localStorage.getItem('monthlyExpenses')) || [];
        expenses.push(newExpense);
        saveExpenses(expenses);

        // UI তে যোগ করা
        renderExpense(newExpense);
        updateTotal();

        // ইনপুট খালি করা
        itemNameInput.value = '';
        itemPriceInput.value = '';
        itemNameInput.focus();
    }
    
    // UI তে খরচ দেখানো
    function renderExpense(expense) {
        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <span>${expense.name}</span>
            <span>${expense.price.toFixed(2)} ৳</span>
            <button class="delete-btn">মুছে ফেলুন</button>
        `;

        // মুছে ফেলার বাটনে ইভেন্ট লিসেনার যোগ করা
        listItem.querySelector('.delete-btn').addEventListener('click', function() {
            deleteExpense(expense, listItem);
        });

        expenseList.appendChild(listItem);
    }

    // খরচ মুছে ফেলার ফাংশন
    function deleteExpense(expenseToDelete, listItem) {
        let expenses = JSON.parse(localStorage.getItem('monthlyExpenses')) || [];
        // যে আইটেমটি মুছতে চান, তা ফিল্টার করে বাদ দেওয়া
        // আইটেম মুছে ফেলার জন্য একটি সহজ কৌশল হিসেবে নাম ও দামের ভিত্তিতে মুছে ফেলা হলো।
        expenses = expenses.filter(expense => 
            expense.name !== expenseToDelete.name || expense.price !== expenseToDelete.price
        ); 
        
        saveExpenses(expenses);
        expenseList.removeChild(listItem);
        updateTotal();
    }

    // ইভেন্ট লিসেনার
    addItemBtn.addEventListener('click', addExpense);
    
    // এন্টার প্রেস করে যোগ করার সুবিধা (অতিরিক্ত)
    itemNameInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            itemPriceInput.focus();
        }
    });
    itemPriceInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addExpense();
        }
    });

    // অ্যাপ্লিকেশন লোড হওয়ার সময় ডেটা লোড করা
    loadExpenses();
});
