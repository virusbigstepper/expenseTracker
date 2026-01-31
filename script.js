document.addEventListener('DOMContentLoaded', ()=>{
    const expenseForm = document.getElementById("expense-form")
    const expenseName = document.getElementById("expense-name")
    const expenseAmount = document.getElementById("expense-amount")
    const expenseList = document.getElementById("expense-list")
    const totalAmountDisplay = document.getElementById("total-amount")
    

    let expenses = JSON.parse(localStorage.getItem('expenses')) || []
    let totalAmount = calculateExpense()


    renderExpenses()

    expenseForm.addEventListener('submit', (e)=>{
        e.preventDefault()
        const name = expenseName.value.trim()
        const amount = parseFloat(expenseAmount.value.trim())

        if(name !== "" && !isNaN(amount) && amount>0){
            const newExpense = {
                id: Date.now(),
                name : name,
                amount : amount
            }
            expenses.push(newExpense)
            saveExpensesLocally()
            renderExpenses()
            updateTotal()

            // clear input after submission 
            expenseName.value = ""
            expenseAmount.value = ""
        }
    })

    function renderExpenses(){
        expenseList.innerHTML = ""
        for(const getElements of expenses){
            const li = document.createElement("li")
            li.innerHTML = `
            ${getElements.name} - $${getElements.amount}
            <button data-id="${getElements.id}">Delete</button>
            `
            expenseList.appendChild(li)
        }
    }

    function calculateExpense(){
        let total = 0
        for(const content of expenses){
            total += content.amount
        }
        return total
    }
    function saveExpensesLocally(){
        localStorage.setItem('expenses', JSON.stringify(expenses))
    }


    function updateTotal(){
        totalAmount = calculateExpense()
        totalAmountDisplay.textContent = totalAmount.toFixed(2)
    }

    expenseList.addEventListener('click', (e)=>{
        if(e.target.tagName === 'BUTTON'){
            const val = parseInt(e.target.getAttribute('data-id'))
            const idx = expenses.findIndex(c=>c.id === val)
            if(idx !== -1){
                expenses.splice(idx,1)
            }
            saveExpensesLocally()
            renderExpenses()
            updateTotal()
        }
    })
})