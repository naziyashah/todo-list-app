let input = document.querySelector("input");
let btn = document.querySelector("button");
let edittask = null;
btn.addEventListener("click", function (event) {
    if(edittask !== null){
      edittask.childNodes[0].textContent = input.value;

        edittask = null;
        input.value = "";   
    
    }
    
    
    else if (input.value === "") {
        console.log("Please fill the input field ");
    } else {
        let task = document.createElement("li");
        let taskContainer = document.querySelector(".task-container");
        task.innerText = input.value;
        taskContainer.append(task);

        let delBtn = document.createElement("button");
        task.append(delBtn)
        delBtn.innerText = "delete";
        delBtn.classList.add("dlbtn");
        delBtn = document.querySelectorAll(".dlbtn");
        for (const el of delBtn) {
            console.log(el);
            el.addEventListener("click", function () {

                let par = this.parentElement;
                console.log(par);
                par.remove();
            });
        }


        let editBtn = document.createElement("button");
        task.append(editBtn)
        editBtn.innerText = "edit";
        editBtn.classList.add("editbtn");


        let editbtn = document.querySelectorAll(".editbtn");
        for (const el of editbtn) {
            console.log(el);
            el.addEventListener("click", function () {
                let par = this.parentElement;
                console.log(par);
                input.value = par.childNodes[0].textContent;

                edittask = par
            });
        }

       input.value = "";
    }







});

