
// ================= GET HTML ELEMENTS =================

const orderForm = document.getElementById("orderForm");

const orderSection = document.getElementById("order");

const orderStatusInputs =
    document.querySelectorAll('input[name="order_status"]');

const paymentInputs =
    document.querySelectorAll('input[name="payment_method"]');

const qrSection = document.getElementById("qrSection");

const slipSection = document.getElementById("slipSection");

const cashSection = document.getElementById("cashSection");

const paymentSlip = document.getElementById("paymentSlip");

const teacherName = document.getElementById("teacherName");

const quantityInput = document.getElementById("quantity");

const sizeInput = document.getElementById("shirtSize");

const colorSection = document.getElementById("colorSection");

const colorInputs = document.querySelectorAll('inpt[name="preferred_color]');


// ================= PRICE DATA =================

// Replace these prices with actual prices later.

const shirtPrices = {
    S: 0,
    M: 0,
    L: 0,
    XL: 0
};


// ================= ORDER STATUS =================

orderStatusInputs.forEach(input => {

    input.addEventListener("change", function () {

        if (this.value === "reserve") {

            // Show order sections
            orderSection.hidden = false;
            colorSection.hidden = false;

            // Enable and require color selection
            colorInputs.forEach(color => {
                color.disabled = false;
                color.required = true;
            });

        } else if (this.value === "non_reserve") {

            // Hide order sections
            orderSection.hidden = true;
            colorSection.hidden = true;

            // Clear and disable color selection
            colorInputs.forEach(color => {
                color.checked = false;
                color.disabled = true;
                color.required = false;
            });

            // Clear payment method
            paymentInputs.forEach(payment => {
                payment.checked = false;
            });

            // Reset order details
            sizeInput.value = "";
            quantityInput.value = 1;

            paymentSlip.value = "";
            teacherName.value = "";

            clearSlipPreview();

            // Hide payment sections
            qrSection.hidden = true;
            slipSection.hidden = true;
            cashSection.hidden = true;

            // Reset required fields
            paymentSlip.required = false;
            teacherName.required = false;

        }

        updateSummary();

    });

});

// Set the correct initial state when the page loads
const initialStatus = document.querySelector(
    'input[name="order_status"]:checked'
);

if (initialStatus) {
    initialStatus.dispatchEvent(new Event("change"));
}


// Paymeny method

paymentInputs.forEach(input => {

    input.addEventListener("change", function () {

        // Hide all payment sections first

        qrSection.hidden = true;
        slipSection.hidden = true;
        cashSection.hidden = true;

        // Reset conditional requirements

        paymentSlip.required = false;
        teacherName.required = false;

        paymentSlip.value = "";
        teacherName.value = "";

        clearSlipPreview();


        if (this.value === "scan_to_pay") {

            qrSection.hidden = false;
            slipSection.hidden = false;

            paymentSlip.required = true;

        }


        if (this.value === "cash") {

            cashSection.hidden = false;

            teacherName.required = true;

        }

    });

});


//Slip Image preview

paymentSlip.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) return;

    const allowedTypes = [
        "image/jpeg",
        "image/png"
    ];

    if (!allowedTypes.includes(file.type)) {

        alert("Please upload JPG or PNG images only.");

        this.value = "";

        clearSlipPreview();

        return;

    }

    // File size limit: 5 MB

    if (file.size > 5 * 1024 * 1024) {

        alert("Image size must not exceed 5 MB.");

        this.value = "";

        clearSlipPreview();

        return;

    }

    const reader = new FileReader();

    reader.onload = function (event) {

        document.getElementById("slipPreview").src =
            event.target.result;

        document.getElementById(
            "slipPreviewContainer"
        ).hidden = false;

    };

    reader.readAsDataURL(file);

});


// Clear image preview

function clearSlipPreview() {

    document.getElementById("slipPreview").src = "";

    document.getElementById(
        "slipPreviewContainer"
    ).hidden = true;

}


// Order summary

function updateSummary() {

    const selectedStatus =
        document.querySelector(
            'input[name="order_status"]:checked'
        );

    const selectedSize = sizeInput.value;

    const quantity = Number(quantityInput.value) || 0;

    const price = shirtPrices[selectedSize] || 0;

    const total = price * quantity;


    document.getElementById("summaryStatus").textContent =
        selectedStatus 
        ? (selectedStatus.value === "reserve" ? "Reserve" : "Not reserving")
        : "-";

    document.getElementById("summarySize").textContent =
        selectedSize || "-";

    document.getElementById("summaryQuantity").textContent =
        quantity;

    document.getElementById("summaryTotal").textContent =
        "฿" + total.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

}


// Update summary when size or quantity changes

sizeInput.addEventListener("change", updateSummary);

quantityInput.addEventListener("input", updateSummary);


// Form submit

orderForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const selectedStatus =
        document.querySelector(
            'input[name="order_status"]:checked'
        );

    if (!selectedStatus) {

        alert("Please select your order intention.");

        return;

    }


    if (selectedStatus.value === "reserve") {

        if (!sizeInput.value) {

            alert("Please select your shirt size.");

            sizeInput.focus();

            return;

        }

        if (Number(quantityInput.value) < 1) {

            alert("Quantity must be at least 1.");

            quantityInput.focus();

            return;

        }

        const selectedPayment =
            document.querySelector(
                'input[name="payment_method"]:checked'
            );

        if (!selectedPayment) {

            alert("Please select a payment method.");

            return;

        }

        if (
            selectedPayment.value === "scan_to_pay" &&
            !paymentSlip.files.length
        ) {

            alert("Please upload your payment slip.");

            paymentSlip.focus();

            return;

        }

        if (
            selectedPayment.value === "cash" &&
            !teacherName.value.trim()
        ) {

            alert("Please enter the teacher's name.");

            teacherName.focus();

            return;

        }

    }


    // Temporary demo success message.
    // API connection will be added later.

    document.getElementById(
        "successMessage"
    ).hidden = false;

    document.getElementById(
        "successMessage"
    ).scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});
