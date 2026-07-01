const search = document.getElementById("search") 
const items = document.querySelectorAll(".values")
const ran = document.querySelector(".ran") 
const ranText = document.querySelector(".ran p") 
const heading = document.querySelector(".heading")
const button = document.querySelector("button")
const commands = document.querySelector(".command")



button.addEventListener("click",()=>{
    commands.classList.remove("hidden")
    heading.classList.add("hidden")
    search.focus()

})


document.addEventListener("keydown", (e) => {

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {

        e.preventDefault(); 

        commands.classList.toggle("hidden");
        heading.classList.toggle("hidden");

        
    }

});

search.addEventListener("input", () => {

    const value = search.value.toLowerCase() 

    items.forEach(item => {

        const left = item.querySelector(".left p") 
        const text = left.textContent 

        if (text.toLowerCase().includes(value)) {

            item.style.display = "flex" 

            if (value === "") {
                left.textContent = text 
            } else {
                const regex = new RegExp(`(${value})`, "gi") 

                left.innerHTML = text.replace(
                    regex,
                    "<span class='highlight'>$1</span>"
                ) 
            }

        } else {

            item.style.display = "none" 

        }

    }) 

    
    items.forEach(i => i.classList.remove("selected")) 

    const firstVisible = [...items].find(
        item => item.style.display !== "none"
    ) 

    if (firstVisible) {
        firstVisible.classList.add("selected") 
    }

}) 


function runCommand(item) {

    const command = item.dataset.command 
    const i = document.querySelector(".command")
    heading.classList.remove("hidden")
    i.classList.add("hidden")
    

    ran.classList.remove("hidden") 

    ranText.textContent = `Ran: ${command}` 

    setTimeout(() => {
        ran.classList.add("hidden") 
    }, 3000) 

}



items.forEach(item => {

    item.addEventListener("click", () => {

        items.forEach(i => i.classList.remove("selected")) 

        item.classList.add("selected") 

        runCommand(item) 

    }) 

}) 



let currentIndex = 0 

items[currentIndex].classList.add("selected") 

document.addEventListener("keydown", (e) => {

    const visibleItems = [...items].filter(
        item => item.style.display !== "none"
    ) 

    if (visibleItems.length === 0) return 

    currentIndex = visibleItems.findIndex(item =>
        item.classList.contains("selected")
    ) 

    if (currentIndex === -1) {
        currentIndex = 0 
        visibleItems[0].classList.add("selected") 
    }

    if (e.key === "ArrowDown") {

        e.preventDefault() 

        visibleItems[currentIndex].classList.remove("selected") 

        currentIndex = (currentIndex + 1) % visibleItems.length 

        visibleItems[currentIndex].classList.add("selected") 

        visibleItems[currentIndex].scrollIntoView({
            block: "nearest",
            behavior: "smooth"
        }) 

    }

    if (e.key === "ArrowUp") {

        e.preventDefault() 

        visibleItems[currentIndex].classList.remove("selected") 

        currentIndex =
            (currentIndex - 1 + visibleItems.length) % visibleItems.length 

        visibleItems[currentIndex].classList.add("selected") 

        visibleItems[currentIndex].scrollIntoView({
            block: "nearest",
            behavior: "smooth"
        }) 

    }


    if (e.key === "Enter") {

        e.preventDefault() 

        const selected = document.querySelector(".values.selected") 

        if (selected) {
            runCommand(selected) 
        }

    }

    if (e.key === "Escape") {

        commands.classList.add("hidden");
        heading.classList.remove("hidden");

    }

}) 