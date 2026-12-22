// // ================= GET HTML ELEMENTS =================

// const orderForm = document.getElementById("orderForm");

// const orderSection = document.getElementById("order");

// const orderStatusInputs = document.querySelectorAll(
//   'input[name="order_status"]',
// );

// const paymentInputs = document.querySelectorAll('input[name="payment_method"]');

// const qrSection = document.getElementById("qrSection");

// const slipSection = document.getElementById("slipSection");

// const cashSection = document.getElementById("cashSection");

// const paymentSlip = document.getElementById("paymentSlip");

// const teacherName = document.getElementById("teacherName");

// const quantityInput = document.getElementById("quantity");

// const sizeInput = document.getElementById("shirtSize");

// const colorSection = document.getElementById("colorSection");

// const colorInputs = document.querySelectorAll('inpt[name="preferred_color]');

// // Price Data
// // Replace these prices with actual prices later.

// const shirtPrices = {
//   S: 0,
//   M: 0,
//   L: 0,
//   XL: 0,
// };

// // ================= ORDER STATUS =================

// orderStatusInputs.forEach((input) => {
//   input.addEventListener("change", function () {
//     if (this.value === "reserve") {
//       // Show order sections
//       orderSection.hidden = false;
//       colorSection.hidden = false;

//       // Enable and require color selection
//       colorInputs.forEach((color) => {
//         color.disabled = false;
//         color.required = true;
//       });
//     } else if (this.value === "non_reserve") {
//       // Hide order sections
//       orderSection.hidden = true;
//       colorSection.hidden = true;

//       // Clear and disable color selection
//       colorInputs.forEach((color) => {
//         color.checked = false;
//         color.disabled = true;
//         color.required = false;
//       });

//       // Clear payment method
//       paymentInputs.forEach((payment) => {
//         payment.checked = false;
//       });

//       // Reset order details
//       sizeInput.value = "";
//       quantityInput.value = 1;

//       paymentSlip.value = "";
//       teacherName.value = "";

//       clearSlipPreview();

//       // Hide payment sections
//       qrSection.hidden = true;
//       slipSection.hidden = true;
//       cashSection.hidden = true;

//       // Reset required fields
//       paymentSlip.required = false;
//       teacherName.required = false;
//     }

//     updateSummary();
//   });
// });

// // Set the correct initial state when the page loads
// const initialStatus = document.querySelector(
//   'input[name="order_status"]:checked',
// );

// if (initialStatus) {
//   initialStatus.dispatchEvent(new Event("change"));
// }

// // Paymeny method

// paymentInputs.forEach((input) => {
//   input.addEventListener("change", function () {
//     // Hide all payment sections first

//     qrSection.hidden = true;
//     slipSection.hidden = true;
//     cashSection.hidden = true;

//     // Reset conditional requirements

//     paymentSlip.required = false;
//     teacherName.required = false;

//     paymentSlip.value = "";
//     teacherName.value = "";

//     clearSlipPreview();

//     if (this.value === "scan_to_pay") {
//       qrSection.hidden = false;
//       slipSection.hidden = false;

//       paymentSlip.required = true;
//     }

//     if (this.value === "cash") {
//       cashSection.hidden = false;

//       teacherName.required = true;
//     }
//   });
// });

// //Slip Image preview

// paymentSlip.addEventListener("change", function () {
//   const file = this.files[0];

//   if (!file) return;

//   const allowedTypes = ["image/jpeg", "image/png"];

//   if (!allowedTypes.includes(file.type)) {
//     alert("Please upload JPG or PNG images only.");

//     this.value = "";

//     clearSlipPreview();

//     return;
//   }

//   // File size limit: 5 MB

//   if (file.size > 5 * 1024 * 1024) {
//     alert("Image size must not exceed 5 MB.");

//     this.value = "";

//     clearSlipPreview();

//     return;
//   }

//   const reader = new FileReader();

//   reader.onload = function (event) {
//     document.getElementById("slipPreview").src = event.target.result;

//     document.getElementById("slipPreviewContainer").hidden = false;
//   };

//   reader.readAsDataURL(file);
// });

// // Clear image preview

// function clearSlipPreview() {
//   document.getElementById("slipPreview").src = "";

//   document.getElementById("slipPreviewContainer").hidden = true;
// }

// // Order summary

// function updateSummary() {
//   const selectedStatus = document.querySelector(
//     'input[name="order_status"]:checked',
//   );

//   const selectedSize = sizeInput.value;

//   const quantity = Number(quantityInput.value) || 0;

//   const price = shirtPrices[selectedSize] || 0;

//   const total = price * quantity;

//   document.getElementById("summaryStatus").textContent = selectedStatus
//     ? selectedStatus.value === "reserve"
//       ? "Reserve"
//       : "Not reserving"
//     : "-";

//   document.getElementById("summarySize").textContent = selectedSize || "-";

//   document.getElementById("summaryQuantity").textContent = quantity;

//   document.getElementById("summaryTotal").textContent =
//     "฿" +
//     total.toLocaleString("en-US", {
//       minimumFractionDigits: 2,
//       maximumFractionDigits: 2,
//     });
// }

// // Update summary when size or quantity changes

// sizeInput.addEventListener("change", updateSummary);

// quantityInput.addEventListener("input", updateSummary);

// // Form submit

// orderForm.addEventListener("submit", function (event) {
//   event.preventDefault();

//   const selectedStatus = document.querySelector(
//     'input[name="order_status"]:checked',
//   );

//   if (!selectedStatus) {
//     alert("Please select your order intention.");

//     return;
//   }

//   if (selectedStatus.value === "reserve") {
//     if (!sizeInput.value) {
//       alert("Please select your shirt size.");

//       sizeInput.focus();

//       return;
//     }

//     if (Number(quantityInput.value) < 1) {
//       alert("Quantity must be at least 1.");

//       quantityInput.focus();

//       return;
//     }

//     const selectedPayment = document.querySelector(
//       'input[name="payment_method"]:checked',
//     );

//     if (!selectedPayment) {
//       alert("Please select a payment method.");

//       return;
//     }

//     if (selectedPayment.value === "scan_to_pay" && !paymentSlip.files.length) {
//       alert("Please upload your payment slip.");

//       paymentSlip.focus();

//       return;
//     }

//     if (selectedPayment.value === "cash" && !teacherName.value.trim()) {
//       alert("Please enter the teacher's name.");

//       teacherName.focus();

//       return;
//     }
//   }

//   // Temporary demo success message.
//   // API connection will be added later.

//   const successMessage = document.getElementById("successMessage");

//   const successKey =
//     selectedStatus.value === "reserve" ? "successReserve" : "successNonReserve";

//   // เปลี่ยนข้อความตามภาษาที่เลือก
// //   const currentLang = localStorage.getItem("language") || "en";

// //   successMessage.querySelector("h5").textContent =
// //     translations[currentLang].submissionSuccessful;

// //   successMessage.querySelector("p").textContent =
// //     translations[currentLang][successKey];

// //   successMessage.hidden = false;

// //   successMessage.scrollIntoView({
// //     behavior: "smooth",
// //     block: "center",
// //   });
// // });

// const successMessage = document.getElementById("successMessage");

// const successKey = selectedStatus.valur === "reserve"
// ? "successReserve"
// : "successNonReserve";

// // เปลี่ยนข้อความตามภาษาที่เลือก
// const currentLang = localStorage.getItem("language" ) || "en";

// successMessage.querySelector("h5").textContent =
// translations[currentLang].submissionSuccessful;

// successMessage.querySelector("p").textContent =
// translations[currentLang][successKey];

// successMessage.hidden = false;

// successMessage.scrollIntoView({
//   behavior: "smooth",
//   block: "center",
// });

//   successMessage.hidden = false;

//   successMessage.scrollIntoView({
//     behavior: "smooth",
//     block: "center",
//   });
// });

// // ================= LANGUAGE SYSTEM =================

// const translations = {
//   en: {
//     title: "Title",
//     studentProfile: "Student Profile",
//     studentInformation: "Student Information",
//     firstName: "First Name",
//     lastName: "Last Name",
//     studentID: "Student ID",
//     grade: "Grade",
//     studyPlan: "Study Plan",
//     classRoom: "Class / Room",
//     phoneNumber: "Phone Number",

//     orderIntention: "Order Intention",
//     reservationPreference: "Reservation Preference",
//     reserveQuestion: "Do you wish to reserve a shop uniform?",
//     reserve: "Reserve",
//     nonReserve: "Non-reserve",

//     colorPreference: "Engineering Shop Shirt Color Preference",
//     chooseColor: "Which color would you prefer?",
//     navyBlue: "Navy Blue",
//     red: "Red",

//     orderDetails: "Order Details",
//     sizeChart: "Size Chart",
//     shirtSize: "Shirt Size",
//     quantity: "Quantity",
//     paymentMethod: "Payment Method",
//     scanToPay: "Scan to Pay",
//     scanDescription: "Payment via QR Code",
//     cash: "Cash",
//     cashDescription: "Pay in cash",
//     paymentSlip: "Payment Slip",
//     paidToTeacher: "Paid to Teacher",
//     additionalNotes: "Additional Notes",
//     orderSummary: "Order Summary",
//     orderStatus: "Order Status",
//     totalPrice: "Total Price",

//     submit: "SUBMIT RESERVATION",
//     submissionSuccessful: "Submission Successful!",
//     submissionDescription: "Your information has been submitted successfully.",

//     alertOrder: "Please select your order intention.",
//     alertSize: "Please select your shirt size.",
//     alertQuantity: "Quantity must be at least 1.",
//     alertPayment: "Please select a payment method.",
//     alertSlip: "Please upload your payment slip.",
//     alertTeacher: "Please enter the teacher's name.",
//     alertFileType: "Please upload JPG or PNG images only.",
//     alertFileSize: "Image size must not exceed 5 MB.",

//     successReserve: "Your uniform reservation has been submitted successfully!",
//     successNonReserve:
//       "Your response has been submitted successfully. Thank you!",
//   },

//   th: {
//     title: "คำนำหน้า",
//     studentProfile: "ข้อมูลนักเรียน",
//     studentInformation: "รายละเอียดนักเรียน",
//     firstName: "ชื่อ",
//     lastName: "นามสกุล",
//     studentID: "รหัสนักเรียน",
//     grade: "ระดับชั้น",
//     studyPlan: "แผนการเรียน",
//     classRoom: "ห้องเรียน",
//     phoneNumber: "เบอร์โทรศัพท์",

//     orderIntention: "ความประสงค์ในการจอง",
//     reservationPreference: "ตัวเลือกการจอง",
//     reserveQuestion: "คุณต้องการจองเสื้อช็อปหรือไม่?",
//     reserve: "ต้องการจอง",
//     nonReserve: "ไม่ต้องการจอง",

//     colorPreference: "สีที่คุณต้องการ",
//     chooseColor: "คุณชอบเสื้อสีใด?",
//     navyBlue: "สีน้ำเงินกรมท่า",
//     red: "สีแดง",

//     orderDetails: "รายละเอียดการสั่งซื้อ",
//     sizeChart: "ตารางขนาดเสื้อ",
//     shirtSize: "ขนาดเสื้อ",
//     quantity: "จำนวน",
//     paymentMethod: "วิธีการชำระเงิน",
//     scanToPay: "สแกนเพื่อชำระเงิน",
//     scanDescription: "ชำระผ่าน QR Code",
//     cash: "เงินสด",
//     cashDescription: "ชำระด้วยเงินสด",
//     paymentSlip: "หลักฐานการชำระเงิน",
//     paidToTeacher: "ชื่อคุณครูที่รับชำระเงิน",
//     additionalNotes: "หมายเหตุเพิ่มเติม",
//     orderSummary: "สรุปรายการสั่งซื้อ",
//     orderStatus: "สถานะการจอง",
//     totalPrice: "ราคารวม",

//     submit: "ส่งแบบฟอร์มการจอง",
//     submissionSuccessful: "ส่งข้อมูลสำเร็จ",
//     submissionDescription: "ส่งข้อมูลของคุณเรียบร้อย",

//     alertOrder: "กรุณาเลือกความประสงค์ในการจอง",
//     alertSize: "กรุณาเลือกขนาดเสื้อ",
//     alertQuantity: "จำนวนเสื้อต้องไม่น้อยกว่า 1 ตัว",
//     alertPayment: "กรุณาเลือกวิธีการชำระเงิน",
//     alertSlip: "กรุณาอัปโหลดหลักฐานการชำระเงิน",
//     alertTeacher: "กรุณากรอกชื่อคุณครู",
//     alertFileType: "กรุณาอัปโหลดเฉพาะไฟล์ JPG หรือ PNG",
//     alertFileSize: "ขนาดไฟล์ต้องไม่เกิน 5 MB",

//     successReserve: "ส่งข้อมูลการจองเสื้อสำเร็จแล้ว!",
//     successNonReserve: "ส่งแบบสำรวจเรียบร้อยแล้ว ขอบคุณ!",
//   },
// };

// // Current language
// let currentLanguage = "en";

// // Get translated text
// function t(key) {
//   return translations[currentLanguage][key] || key;
// }

// // Change language
// function changeLanguage(lang) {
//   if (!translations[lang]) return;

//   currentLanguage = lang;

//   document.querySelectorAll("[data-i18n]").forEach((element) => {
//     const key = element.dataset.i18n;

//     if (translations[lang][key]) {
//       element.textContent = translations[lang][key];
//     }
//   });

//   // Translate placeholders
//   document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
//     const key = element.dataset.i18nPlaceholder;

//     if (translations[lang][key]) {
//       element.placeholder = translations[lang][key];
//     }
//   });

//   document.documentElement.lang = lang;

//   document.getElementById("langEN").className =
//     lang === "en" ? "btn btn-sm btn-light" : "btn btn-sm btn-outline-light";

//   document.getElementById("langTH").className =
//     lang === "th" ? "btn btn-sm btn-light" : "btn btn-sm btn-outline-light";
// }



//  GET HTML ELEMENTS 

const orderForm = document.getElementById("orderForm");
const orderSection = document.getElementById("order");

const orderStatusInputs = document.querySelectorAll(
  'input[name="order_status"]'
);

const paymentInputs = document.querySelectorAll(
  'input[name="payment_method"]'
);

const qrSection = document.getElementById("qrSection");
const slipSection = document.getElementById("slipSection");
const cashSection = document.getElementById("cashSection");

const paymentSlip = document.getElementById("paymentSlip");
const teacherName = document.getElementById("teacherName");

const quantityInput = document.getElementById("quantity");
const sizeInput = document.getElementById("shirtSize");

const colorSection = document.getElementById("colorSection");

// FIX: input (not inpt)
const colorInputs = document.querySelectorAll(
  'input[name="preferred_color"]'
);

const successMessage = document.getElementById("successMessage");


// PRICE DATA 
const shirtPrices = {
  S: 0,
  M: 0,
  L: 0,
  XL: 0,
};


//  ORDER STATUS 

orderStatusInputs.forEach((input) => {
  input.addEventListener("change", function () {

    if (this.value === "reserve") {

      orderSection.hidden = false;
      colorSection.hidden = false;

      colorInputs.forEach((color) => {
        color.disabled = false;
        color.required = true;
      });

    } else if (this.value === "non_reserve") {

      orderSection.hidden = true;
      colorSection.hidden = true;

      colorInputs.forEach((color) => {
        color.checked = false;
        color.disabled = true;
        color.required = false;
      });

      // Clear payment method
      paymentInputs.forEach((payment) => {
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


// Set initial order status

const initialStatus = document.querySelector(
  'input[name="order_status"]:checked'
);

if (initialStatus) {
  initialStatus.dispatchEvent(new Event("change"));
}


//  PAYMENT METHOD 

paymentInputs.forEach((input) => {
  input.addEventListener("change", function () {

    qrSection.hidden = true;
    slipSection.hidden = true;
    cashSection.hidden = true;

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


// SLIP IMAGE PREVIEW 

paymentSlip.addEventListener("change", function () {

  const file = this.files[0];

  if (!file) return;

  const allowedTypes = ["image/jpeg", "image/png"];

  if (!allowedTypes.includes(file.type)) {

    alert(t("alertFileType"));

    this.value = "";

    clearSlipPreview();

    return;
  }

  // Maximum file size: 5 MB

  if (file.size > 5 * 1024 * 1024) {

    alert(t("alertFileSize"));

    this.value = "";

    clearSlipPreview();

    return;
  }

  const reader = new FileReader();

  reader.onload = function (event) {

    document.getElementById("slipPreview").src =
      event.target.result;

    document.getElementById("slipPreviewContainer").hidden = false;
  };

  reader.readAsDataURL(file);
});


//  CLEAR SLIP PREVIEW 

function clearSlipPreview() {

  document.getElementById("slipPreview").src = "";

  document.getElementById("slipPreviewContainer").hidden = true;
}


//  ORDER SUMMARY 

function updateSummary() {

  const selectedStatus = document.querySelector(
    'input[name="order_status"]:checked'
  );

  const selectedSize = sizeInput.value;

  const quantity = Number(quantityInput.value) || 0;

  const price = shirtPrices[selectedSize] || 0;

  const total = price * quantity;

  document.getElementById("summaryStatus").textContent =
    selectedStatus
      ? selectedStatus.value === "reserve"
        ? t("reserve")
        : t("nonReserve")
      : "-";

  document.getElementById("summarySize").textContent =
    selectedSize || "-";

  document.getElementById("summaryQuantity").textContent =
    quantity;

  document.getElementById("summaryTotal").textContent =
    "฿" +
    total.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
}


// Update summary

sizeInput.addEventListener("change", updateSummary);

quantityInput.addEventListener("input", updateSummary);


//  FORM SUBMIT 

orderForm.addEventListener("submit", function (event) {

  event.preventDefault();

  const selectedStatus = document.querySelector(
    'input[name="order_status"]:checked'
  );

  // Check order intention

  if (!selectedStatus) {

    alert(t("alertOrder"));

    return;
  }


  // Validate only when reserving

  if (selectedStatus.value === "reserve") {

    if (!sizeInput.value) {

      alert(t("alertSize"));

      sizeInput.focus();

      return;
    }

    if (Number(quantityInput.value) < 1) {

      alert(t("alertQuantity"));

      quantityInput.focus();

      return;
    }

    // Check payment method

    const selectedPayment = document.querySelector(
      'input[name="payment_method"]:checked'
    );

    if (!selectedPayment) {

      alert(t("alertPayment"));

      return;
    }

    // Check payment slip

    if (
      selectedPayment.value === "scan_to_pay" &&
      !paymentSlip.files.length
    ) {

      alert(t("alertSlip"));

      paymentSlip.focus();

      return;
    }

    // Check teacher name

    if (
      selectedPayment.value === "cash" &&
      !teacherName.value.trim()
    ) {

      alert(t("alertTeacher"));

      teacherName.focus();

      return;
    }
  }


  //  SUCCESS MESSAGE 

  const successKey =
    selectedStatus.value === "reserve"
      ? "successReserve"
      : "successNonReserve";

  // Translate success message using current language

  successMessage.querySelector("h5").textContent =
    t("submissionSuccessful");

  successMessage.querySelector("p").textContent =
    t(successKey);

  // Show success message

  successMessage.hidden = false;

  successMessage.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });

});


//  LANGUAGE SYSTEM 

const translations = {

  en: {

    title: "Title",
    studentProfile: "Student Profile",
    studentInformation: "Student Information",
    firstName: "First Name",
    lastName: "Last Name",
    studentID: "Student ID",
    grade: "Grade",
    studyPlan: "Study Plan",
    classRoom: "Class / Room",
    phoneNumber: "Phone Number",

    orderIntention: "Order Intention",
    reservationPreference: "Reservation Preference",
    reserveQuestion: "Do you wish to reserve a shop uniform?",
    reserve: "Reserve",
    nonReserve: "Non-reserve",

    colorPreference: "Engineering Shop Shirt Color Preference",
    chooseColor: "Which color would you prefer?",
    navyBlue: "Navy Blue",
    red: "Red",

    orderDetails: "Order Details",
    sizeChart: "Size Chart",
    shirtSize: "Shirt Size",
    quantity: "Quantity",
    paymentMethod: "Payment Method",
    scanToPay: "Scan to Pay",
    scanDescription: "Payment via QR Code",
    cash: "Cash",
    cashDescription: "Pay in cash",
    paymentSlip: "Payment Slip",
    paidToTeacher: "Paid to Teacher",
    additionalNotes: "Additional Notes",
    orderSummary: "Order Summary",
    orderStatus: "Order Status",
    totalPrice: "Total Price",

    submit: "SUBMIT RESERVATION",

    submissionSuccessful: "Submission Successful!",
    submissionDescription: "Your information has been submitted successfully.",

    alertOrder: "Please select your order intention.",
    alertSize: "Please select your shirt size.",
    alertQuantity: "Quantity must be at least 1.",
    alertPayment: "Please select a payment method.",
    alertSlip: "Please upload your payment slip.",
    alertTeacher: "Please enter the teacher's name.",
    alertFileType: "Please upload JPG or PNG images only.",
    alertFileSize: "Image size must not exceed 5 MB.",

    successReserve: "Your uniform reservation has been submitted successfully!",
    successNonReserve: "Your response has been submitted successfully. Thank you!"
  },


  th: {

    title: "คำนำหน้า",
    studentProfile: "ข้อมูลนักเรียน",
    studentInformation: "รายละเอียดนักเรียน",
    firstName: "ชื่อ",
    lastName: "นามสกุล",
    studentID: "รหัสนักเรียน",
    grade: "ระดับชั้น",
    studyPlan: "แผนการเรียน",
    classRoom: "ห้องเรียน",
    phoneNumber: "เบอร์โทรศัพท์",

    orderIntention: "ความประสงค์ในการจอง",
    reservationPreference: "ตัวเลือกการจอง",
    reserveQuestion: "คุณต้องการจองเสื้อช็อปหรือไม่?",
    reserve: "ต้องการจอง",
    nonReserve: "ไม่ต้องการจอง",

    colorPreference: "สีที่คุณต้องการ",
    chooseColor: "คุณชอบเสื้อสีใด?",
    navyBlue: "สีน้ำเงินกรมท่า",
    red: "สีแดง",

    orderDetails: "รายละเอียดการสั่งซื้อ",
    sizeChart: "ตารางขนาดเสื้อ",
    shirtSize: "ขนาดเสื้อ",
    quantity: "จำนวน",
    paymentMethod: "วิธีการชำระเงิน",
    scanToPay: "สแกนเพื่อชำระเงิน",
    scanDescription: "ชำระผ่าน QR Code",
    cash: "เงินสด",
    cashDescription: "ชำระด้วยเงินสด",
    paymentSlip: "หลักฐานการชำระเงิน",
    paidToTeacher: "ชื่อคุณครูที่รับชำระเงิน",
    additionalNotes: "หมายเหตุเพิ่มเติม",
    orderSummary: "สรุปรายการสั่งซื้อ",
    orderStatus: "สถานะการจอง",
    totalPrice: "ราคารวม",

    submit: "ส่งแบบฟอร์มการจอง",

    submissionSuccessful: "ส่งข้อมูลสำเร็จ",
    submissionDescription: "ส่งข้อมูลของคุณเรียบร้อย",

    alertOrder: "กรุณาเลือกความประสงค์ในการจอง",
    alertSize: "กรุณาเลือกขนาดเสื้อ",
    alertQuantity: "จำนวนเสื้อต้องไม่น้อยกว่า 1 ตัว",
    alertPayment: "กรุณาเลือกวิธีการชำระเงิน",
    alertSlip: "กรุณาอัปโหลดหลักฐานการชำระเงิน",
    alertTeacher: "กรุณากรอกชื่อคุณครู",
    alertFileType: "กรุณาอัปโหลดเฉพาะไฟล์ JPG หรือ PNG",
    alertFileSize: "ขนาดไฟล์ต้องไม่เกิน 5 MB",

    successReserve: "ส่งข้อมูลการจองเสื้อสำเร็จแล้ว!",
    successNonReserve: "ส่งแบบสำรวจเรียบร้อยแล้ว ขอบคุณ!"
  }

};


//  CURRENT LANGUAGE 

let currentLanguage =
  localStorage.getItem("language") || "en";


// Get translated text

function t(key) {

  return translations[currentLanguage]?.[key] || key;
}


//  CHANGE LANGUAGE 

function changeLanguage(lang) {

  if (!translations[lang]) return;

  currentLanguage = lang;

  localStorage.setItem("language", lang);

  // Translate text

  document.querySelectorAll("[data-i18n]").forEach((element) => {

    const key = element.dataset.i18n;

    if (translations[lang][key]) {
      element.textContent = translations[lang][key];
    }

  });


  // Translate placeholders

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {

    const key = element.dataset.i18nPlaceholder;

    if (translations[lang][key]) {
      element.placeholder = translations[lang][key];
    }

  });


  // Update document language

  document.documentElement.lang = lang;


  // Update language buttons

  document.getElementById("langEN").className =
    lang === "en"
      ? "btn btn-sm btn-light"
      : "btn btn-sm btn-outline-light";

  document.getElementById("langTH").className =
    lang === "th"
      ? "btn btn-sm btn-light"
      : "btn btn-sm btn-outline-light";


  // Update order summary

  updateSummary();

}


//  INITIALIZE LANGUAGE 

changeLanguage(currentLanguage);
