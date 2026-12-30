
// Add Product Function
function addItem() {

    let tbody = document.getElementById("items");

    let row = document.createElement("tr");

    row.innerHTML = `
        <td>
            <input type="text"
            placeholder="Product Name">
        </td>

        <td>
            <input type="number"
            min="0" value="1"
            oninput="calculate()">
        </td>

        <td>
            <input type="number"
            min="0" value="0"
            oninput="calculate()">
        </td>

        <td class="amount">0.00</td>

        <td class="no-print">
            <button class="delete"
            onclick="deleteItem(this)">
            Delete
            </button>
        </td>
    `;

    tbody.appendChild(row);

    calculate();
}


// Delete Product Function
function deleteItem(button) {

    button.closest("tr").remove();

    calculate();
}


// Calculate Invoice Function
function calculate() {

    let rows = document.querySelectorAll("#items tr");

    let subtotal = 0;

    rows.forEach(row => {

        let inputs = row.querySelectorAll("input");

        let quantity = Number(inputs[1].value) || 0;

        let price = Number(inputs[2].value) || 0;

        let amount = quantity * price;

        row.querySelector(".amount").innerText =
            amount.toFixed(2);

        subtotal += amount;

    });


    // GST Calculation
    let gst = subtotal * 18 / 100;

    // Grand Total
    let grandtotal = subtotal + gst;


    document.getElementById("subtotal").innerText =
        subtotal.toFixed(2);

    document.getElementById("gst").innerText =
        gst.toFixed(2);

    document.getElementById("grandtotal").innerText =
        grandtotal.toFixed(2);

}


// Print Invoice Function
function printInvoice() {

    window.print();

}


// Set Current Date
window.onload = function() {

    document.getElementById("date").value =
        new Date().toISOString().split("T")[0];

    addItem();

};
