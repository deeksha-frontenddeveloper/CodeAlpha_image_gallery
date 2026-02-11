filterSelection("all")

function filterSelection(category){
  let boxes = document.getElementsByClassName("box");

  if(category == "all") category = "";

  for(let i=0;i<boxes.length;i++){
    boxes[i].classList.remove("show");
    if(boxes[i].className.indexOf(category) > -1){
      boxes[i].classList.add("show");
    }
  }
}