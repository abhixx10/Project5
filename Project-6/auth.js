// const sidePanel = document.getElementById("side-panel");
// const userBtn = document.getElementById("userBtn");
// const closeBtn = document.getElementById("closePanel");

// // Toggle Sidebar
// userBtn.onclick = () => sidePanel.classList.add("open");
// closeBtn.onclick = () => sidePanel.classList.remove("open");

// // Simulation logic
// document.getElementById("sendOtp").onclick = () => {
//     const email = document.getElementById("email").value;
//     if(email.includes("@")) {
//         alert("Verification Code Sent to " + email + " (Default: 0000)");
//         document.getElementById("otp-area").style.display = "block";
//     } else {
//         alert("Please enter a valid Gmail address.");
//     }
// };

// document.getElementById("verify").onclick = () => {
//     const otp = document.getElementById("otp").value;
//     if(otp === "0000") {
//         document.getElementById("login-view").style.display = "none";
//         document.getElementById("profile-view").style.display = "block";
//         userBtn.style.color = "#ff3e3e";
//     } else {
//         alert("Wrong OTP!");
//     }
// };

// document.getElementById("logout").onclick = () => {
//     location.reload();
// };