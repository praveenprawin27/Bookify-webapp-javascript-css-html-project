var popupoverlay=document.querySelector(".popup-overlay")
var popupbox=document.querySelector(".popup-box")
var addpopupbutton=document.getElementById("add-popup-button")
addpopupbutton.addEventListener("click",function(event){
  popupoverlay.style.display="block"
  popupbox.style.display="block"
})
var addbook=document.getElementById("add-book")
var cancelpopup=document.getElementById("cancel-popup")
addbook.addEventListener("click",function(event){
  event.preventDefault()
})
cancelpopup.addEventListener("click",function(event){
  event.preventDefault()
  popupoverlay.style.display="none"
  popupbox.style.display="none"
})
var booktitleinput=document.getElementById("book-title-input")
var bookauthorinput=document.getElementById("book-author-input")
var bookdescriptioninput=document.getElementById("book-description-input")
var container=document.querySelector(".container")
addbook.addEventListener("click",function(event){
  var div=document.createElement("div")
  div.setAttribute("class","book-container")
  div.innerHTML=`<h2>${booktitleinput.value}</h2><h5>${bookauthorinput.value}</h5><p>${bookdescriptioninput.value}</p><button onclick="deletebook(event)">Delete</button>`
  container.append(div)
  popupoverlay.style.display="none"
  popupbox.style.display="none"
  
})
function deletebook(event)
{
  event.target.parentElement.remove()
}
