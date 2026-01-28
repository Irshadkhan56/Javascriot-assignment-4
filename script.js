// ===============================
// Step 1: Logical AND (&&)
// ===============================

// Variables
let age = 20;
let feePaid = true;

// Condition check
if (age >= 18 && feePaid === true) {
  console.log("Exam Allowed");
} else {
  console.log("Exam Not Allowed");
}

// Explanation:
// Both conditions must be true
// age >= 18  AND  feePaid = true



// ===============================
// Step 2: Logical OR (||)
// ===============================

// Variables
let emailCorrect = false;
let phoneCorrect = true;

// Condition check
if (emailCorrect === true || phoneCorrect === true) {
  console.log("Login Successful");
} else {
  console.log("Login Failed");
}

// Explanation:
// At least ONE condition must be true
// emailCorrect OR phoneCorrect



// ===============================
// Step 3: Logical NOT (!)
// ===============================

// Variable
let isBlocked = false;

// Condition check
if (!isBlocked) {
  console.log("Access Allowed");
} else {
  console.log("Access Denied");
}

// Explanation:
// ! reverses the value
// isBlocked = false → !false = true → Access Allowed



// ===============================
// Step 4: Combine Logical Operators
// ===============================

// Variables
let isLoggedIn = true;
let isPremium = false;
let hasCoupon = true;

// Condition check
if (isLoggedIn && (isPremium || hasCoupon)) {
  console.log("Special Discount Applied");
} else {
  console.log("No Discount");
}

// Explanation:
// User must be logged in
// AND
// User must be premium OR have a coupon



// ===============================
// Step 5: Practice Task
// ===============================

// Try changing values above and observe results
// 
isLoggedIn = false → No Discount
// isLoggedIn = true, hasCoupon = false, isPremium = false → No Discount
// isLoggedIn = true, isPremium = true → Discount Applied
