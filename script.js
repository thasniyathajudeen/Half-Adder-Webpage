
const a = document.getElementById("a");
const b = document.getElementById("b");

// Calculate Half Adder

function calculate() {

    let A = Number(a.value);
    let B = Number(b.value);

    // Half Adder calculation

    let Sum = A ^ B;

    let Carry = A & B;

    // Display outputs

    document.getElementById("sum").innerText = Sum;
    document.getElementById("carry").innerText = Carry;

    highlightRow();
}

// Generate truth table

function createTruthTable() {

    const table = document.getElementById("truthTable");

    for (let A = 0; A <= 1; A++) {

        for (let B = 0; B <= 1; B++) {

            let Sum = A ^ B;

            let Carry = A & B;

            let row = document.createElement("tr");

            row.dataset.a = A;
            row.dataset.b = B;

            row.innerHTML = `
                <td>${A}</td>
                <td>${B}</td>
                <td>${Sum}</td>
                <td>${Carry}</td>
            `;

            table.appendChild(row);
        }
    }
}

// Highlight selected input combination

function highlightRow() {

    let rows = document.querySelectorAll("#truthTable tr");

    rows.forEach(row => {

        let match =
            Number(row.dataset.a) === Number(a.value) &&
            Number(row.dataset.b) === Number(b.value);

        row.classList.toggle("selected", match);

    });
}

// Reset inputs

function resetInputs() {

    a.value = "0";
    b.value = "0";

    calculate();
}

// Update automatically when input changes

a.addEventListener("change", calculate);
b.addEventListener("change", calculate);

// Start

createTruthTable();
calculate();
