function changeQuantity(card,x){
    let quantity = card.querySelector(".quantity")
    let currentQuantity=parseInt(quantity.textContent,10)
    let nextQuantity=currentQuantity+x
    if (nextQuantity>=0){
        quantity.textContent=nextQuantity
        updateTotal()
    }
}

function deleteCard(card){
    let container=card.querySelector(".card-body")
    let img = card.querySelector(".card-img-top")
    container.remove()
    img.remove()
    updateTotal()
}

function likeCard(card){
    let heart=card.querySelector(".fa-heart")
    if(heart.style.color=="black"){
        heart.style.color="red"
    } else{
        heart.style.color="black"
    }
}

function updateTotal(){
    const cards = document.querySelectorAll(".card")
    let total=0
    cards.forEach((card)=>{
        const quantity = parseInt(card.querySelector(".quantity").textContent,10)
        const unitPrice = parseInt(card.querySelector(".unit-price").textContent,10)
        total+=quantity*unitPrice
    })
    const totaEl=document.querySelector(".total")
    totaEl.textContent=total
}
const cards = document.querySelectorAll(".card")
cards.forEach((card) => {
    const btnPlus = card.querySelector(".fa-plus-circle")
    const btnMinus = card.querySelector(".fa-minus-circle")
    const trash = card.querySelector(".fa-trash-alt")
    const heart= card.querySelector(".fa-heart")
    btnPlus.addEventListener("click",()=>changeQuantity(card,1))
    btnMinus.addEventListener("click",()=>changeQuantity(card,-1))
    trash.addEventListener("click",()=>deleteCard(card))
    heart.addEventListener("click",()=>likeCard(card))    
})