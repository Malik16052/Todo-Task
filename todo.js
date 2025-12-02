let body = document.querySelector("body")

let myInput = document.querySelector(".input")
myInput.style.cursor = "pointer"

let myBtn = document.querySelector(".btn")
myBtn.style.cursor = "pointer"

let myUl = document.createElement("ul")


let editMode = false;   // Edit rejimi aktivdir?
let editedLi = null;

function func() {

    if (editMode) {
        editedLi.textContent = myInput.value
        myInput.value = ""
        myBtn.textContent = "Click Me"
        editMode = false
        return;
    }


    if (myInput.value == "") {
        alert("Cannot list")
    }
    else {
        let myLi = document.createElement("li")
        let textSpan = document.createElement("span")
        textSpan.textContent = myInput.value
        myInput.value = ""
        let done = document.createElement("p")
        let deleteBtn = document.createElement("p")
        let edit = document.createElement("p")
        let border = document.createElement("border")

        done.innerText = "✅"
        deleteBtn.innerText = "🗑️"
        edit.innerText = "✏️"

        myLi.style.display = "flex"
        myLi.style.justifyContent = "spacearound"
        myLi.style.alignItems = "center"
        myLi.style.gap = "15px"
        myLi.style.color = "black"
        myLi.style.margin = "20px"
        myLi.style.cursor = "pointer"

        textSpan.style.border = "1px solid white"
        textSpan.style.padding = "10px"
        textSpan.style.width = "10%"
        textSpan.style.borderRadius = "15px"
        textSpan.style.overflow = "hidden"
        textSpan.style.textOverflow = "ellipsis"
        textSpan.style.backgroundColor = "white"

        done.style.border = "1px solid white"
        done.style.borderRadius = "15px"
        done.style.padding = "10px"
        done.style.width = "2%"
        done.style.backgroundColor = "white"


        deleteBtn.style.border = "1px solid white"
        deleteBtn.style.borderRadius = "15px"
        deleteBtn.style.padding = "10px"
        deleteBtn.style.width = "2%"
        deleteBtn.style.backgroundColor = "white"


        edit.style.border = "1px solid white"
        edit.style.borderRadius = "15px"
        edit.style.padding = "10px"
        edit.style.width = "2%"
        edit.style.backgroundColor = "white"





        myLi.append(textSpan, done, deleteBtn, edit)
        myUl.append(myLi)



        done.addEventListener("click", () => {
            textSpan.style.textDecoration = "line-through"
            textSpan.style.color = "green"

        })

        deleteBtn.addEventListener("click", () => {
            myLi.remove();
        })

        edit.addEventListener("click", () => {
            editMode = true
            editedLi = textSpan
            myBtn.textContent = "Save"
            myInput.value = textSpan.textContent


        })


    }



}


myBtn.addEventListener("click", func)


body.append(myUl)
