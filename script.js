// ENTER LIBRARY
function enterLibrary() {
    alert("Welcome to the Library!");
}

// OPEN MODAL
function openPortal() {
    document.getElementById("portalModal").style.display = "flex";
}

// CLOSE MODAL
function closePortal() {
    document.getElementById("portalModal").style.display = "none";
}

// SELECT ROLE (redirects to pages)
function selectRole(role) {
    if (role === "student") {
        window.location.href = "student.html"; 
    } else if (role === "booking") {
        window.location.href = "booking.html"; 
    } else if (role === "admin") {
        window.location.href = "admin.html"; 
    }
}

// BLOCKED ACCOUNT DEMO
function blockedAccount() {
    alert("This account is blocked. Please contact the library.");
}

function selectRole(role) {
    if (role === "student") {
        alert("Redirecting to Student Portal...");
        window.location.href = "student.html"; // pupunta sa student form
    } else if (role === "booking") {
        alert("Opening Seat & Space Booking...");
        window.location.href = "booking.html"; // pupunta sa booking page
    } else if (role === "admin") {
        alert("Admin Panel Access...");
        window.location.href = "admin.html"; // pupunta sa admin page
    }
}

function goBooking() {
    window.location.href = "booking.html"; // pupunta sa booking page
}

// OPEN REGISTER MODAL
function openRegister() {
    document.getElementById("registerModal").style.display = "flex";
}

// CLOSE REGISTER MODAL
function closeRegister() {
    document.getElementById("registerModal").style.display = "none";
}
