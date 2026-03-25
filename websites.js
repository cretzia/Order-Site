document.addEventListener("DOMContentLoaded", () =>{
 document.getElementById("submitBtn").addEventListener("click", function(e) {
    e.preventDefault();

    const userTitle = document.getElementById("userTitle").value.trim();
    const userMessage = document.getElementById("userMessage").value.trim();

    if (!userTitle || !userMessage) {
        alert("Fill in both fields.");
        return;
    }

    const phoneNumber = "+201013430536";

    const message =
 `thank you from ordering from cretzia
 order type:extra services (websites coding)
 your id:@ ${userTitle}
 breif of work needed: ${userMessage}.`;

    var url = 'https://wa.me/' + phoneNumber + '?text=' + encodeURIComponent(message);

    window.open(url, "_blank")
})
})