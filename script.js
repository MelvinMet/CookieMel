const nupp1 = document.querySelector("#btn1")
const value = document.querySelector("#val")
const cookie = document.querySelector("#img1")
const nupp2 = document.querySelector("#btn2")
let double = false

let amount = 0

nupp1.addEventListener("click", function(){
if (double === true) {
	amount = amount + 2
	value.textContent = amount
    cookie.style.width = amount
}
else {
	amount = amount + 1
	value.textContent = amount
    cookie.style.width = amount
}})

nupp2.addEventListener("click", function(){
	if (amount >= 50) {
		amount = amount - 50
		cookie.style.width = amount
		value.textContent = amount
		nupp2.remove()
		double = true
	}
})