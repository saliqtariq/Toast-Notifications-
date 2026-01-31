let toastBox = document.getElementById("toast-box");
let Successmsg = '<i class="fa-regular fa-circle-check"></i> Successfully submitted';
let Errormsg = '<i class="fa-solid fa-xmark"></i> There was an error';
let Invalidmsg = '<i class="fa-solid fa-exclamation"></i> Invalid input, check again';



function showtoast(msg) {
    let toast = document.createElement("div")
    toast.classList.add("toast");
    toast.innerHTML = msg;
    toastBox.appendChild(toast);

    if(msg.includes('error')) {
        toast.classList.add('error');
    }
    if(msg.includes("Invalid")) {
        toast.classList.add("invalid");
    }
    setTimeout(() => {
        toast.remove();
    },6000)

    }