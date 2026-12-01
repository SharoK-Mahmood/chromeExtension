let inputBtn = document.getElementById("input-btn")
const inputEl = document.getElementById("input-el")
const ulEl=document.getElementById("ul-el")
const deleteBtn = document.getElementById("delete-btn")
let myLinks = []  


const linksFromLocalStorage = JSON.parse(localStorage.getItem("myLinks"))
if(linksFromLocalStorage){
    myLinks = linksFromLocalStorage
    render(myLinks)
}

const tabBtn = document.getElementById("save-btn")


tabBtn.addEventListener("click",function(){
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
    myLinks.push(tabs[0].url)
    localStorage.setItem("myLinks",JSON.stringify(myLinks))
    render(myLinks)
}) 
})

function render(links){
    let listItem =""
    for(let i =0; i<links.length; i++){
    listItem +=`
    <li>
        <a target='_blank' href='${links[i]}'>
            ${links[i]}
        </a>
    </li>`  
    }
    ulEl.innerHTML = listItem
}

inputBtn.addEventListener("click", function(){
    if(inputEl.value !=""){
        
        myLinks.push(inputEl.value); 
        localStorage.setItem("myLinks",JSON.stringify(myLinks))
        
        render(myLinks)
        inputEl.value=""
    }
    
})

deleteBtn.addEventListener("dblclick",function(){
    localStorage.clear()
    myLinks=[]
    render(myLinks)
})
