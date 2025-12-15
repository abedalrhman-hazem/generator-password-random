const btnEl = document.querySelector(".btn");
btnEl.addEventListener("click", () => {
    createPassword();
});
const inputEl = document.getElementById("input");
const copyIconEl = document.querySelector(".fa-copy");
const alertContainerEl = document.querySelector(".alert-container");

copyIconEl.addEventListener("click", () => {
    coptPassword();
})



function createPassword() {
    const chars = "0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*()ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const passwordLength = 14;
    let password = "";
    for (let index =0; index < passwordLength; index++) {
        const randomNum = Math.floor(Math.random() * chars.length); 
        password += chars.substring(randomNum, randomNum + 1);
        console.log(randomNum,password);
    }
    inputEl.value = password;
    

}

function coptPassword() {
    inputEl.select();
    inputEl.setSelectionRange(0, 9999);
    navigator.clipboard.writeText(inputEl.value);
    




}