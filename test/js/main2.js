// Set Main Variablle
var landingPage = document.querySelector(".landing");
var sourceColor = document.querySelectorAll(".colors-list li");
var defaultColors = "chocolate-#247fff-aqua-chartreuse-coral";
var gear = document.querySelector(".setting-box .togle");
var randomBacground = document.querySelectorAll(".random-background span");

// Check If sessionStorage Is Not Empetey
function checkSessionStorage() {
    // Start Check SessionStaorage for new color
    function NewColor() {
        sourceColor.forEach((e) => {

        })
    }NewColor()
    // End Check SessionStaorage for new color
    // check if SessionStaorage Is Not Emptey for main color
    function mainColor() {
    let Check = sessionStorage.getItem("main-color")
    if (Check !== null) {
        
        document.documentElement.style.setProperty("--main-color", Check);
         
        sourceColor.forEach((e) => {
            // remove Active Class From All Elements
            e.classList.remove("active");
    
            // Add Active Class For Target Element
            if (e.dataset.color == Check) {
                e.classList.add("active")
            }
    
        })
        }

    }mainColor()
    // End check if SessionStaorage Is Not Emptey for main color

    // Start Check SessionStaorage if not Empety for random background
    function RandomBacground() {
        let checkbackground = sessionStorage.getItem("randobackground");
        console.log(checkbackground)
        if (checkbackground !== null) {
            randomBacground.forEach((element) => {
                element.classList.remove("active");
                if (element.getAttribute("data-randomBackground") == checkbackground) {
                    element.classList.add("active")
                }

                // condition for play or off random background on reload
                if (checkbackground == "yes") {
                    backgroundOption = true;
                    landing()
                } else {
                    backgroundOption = false;
                    clearInterval(backgroundInterval)
                }
            })
        }
    } RandomBacground()
    // End Check SessionStaorage if not Empety for random background
    
}checkSessionStorage()
// Start Setting Box
function setting() {
    // Show Setting Box When Gear On Click
    gear.onclick = () => {
        document.querySelector(".setting-box").classList.toggle("open")
        gear.children[0].classList.toggle("fa-spin")
    }
    let optionSetting = document.querySelector(".setting-box .option-setting");
    console.log(optionSetting)
    // Start Re Set Main Color

    let i = 1; 
    sourceColor.forEach((e) => {
        if(sessionStorage.getItem(`li${e.dataset.number}`) == undefined){
            sessionStorage.setItem(`li${e.dataset.number}`, e.dataset.color);
            i++;
        } else {
            e.dataset.color = sessionStorage.getItem(`li${e.dataset.number}`);
            e.style.backgroundColor = sessionStorage.getItem(`li${e.dataset.number}`);
            if (e.dataset.color == sessionStorage.getItem("main-color")) {
                e.classList.add("active")
            }
        }
        if (i == 6) { i = 1; }
    })

    console.log(defaultColors)
    sourceColor.forEach(li => {
        li.addEventListener("click", (e) => {
            // remove class active
            sourceColor.forEach((e) => {
                e.classList.remove("active")
            })
            // creatte element for change color
            let changeColor = document.createElement("div");
            let change = document.createElement("span");
            let dfault = document.createElement("span");

            // set class name
            changeColor.classList.add("change-color");
            change.classList.add("change");
            dfault.classList.add("default");

            // create text node for change color
            let changeText = document.createTextNode("Change");
            let defaultText = document.createTextNode("Default");

            // Append text node to element
            change.appendChild(changeText);
            dfault.appendChild(defaultText);

            // Append element to main div for change color
            changeColor.appendChild(change);
            if (defaultColors.includes(e.target.dataset.color) == false) {
                changeColor.appendChild(dfault)
            }
            // Append change color to option setting
            if (optionSetting.lastChild.className == "change-color") {
                optionSetting.lastChild.remove()
            }
            // optionSetting.remove(changeColor)
            optionSetting.appendChild(changeColor);
            // First Option (Change Option)
            document.addEventListener("click", (e) => {
                if (e.target.className == "change") {
                    console.log("goood")
                    changeColor.remove()
                    if (optionSetting.lastChild.className == "new-color") {
                        optionSetting.lastChild.remove();
                    }
                    let newColor = document.createElement("input");

                    newColor.className = "new-color"

                    newColor.setAttribute("type", "color")
                    let backgroundColorForNewColor = [];
                    sourceColor.forEach((e) => {
                        backgroundColorForNewColor.push(e.dataset.color)
                    })
                    console.log(backgroundColorForNewColor);
                    document.documentElement.style.setProperty("--after-background", `radial-gradient(circle at -100%, ${backgroundColorForNewColor[0]}, ${backgroundColorForNewColor[1]}, ${backgroundColorForNewColor[2]}, ${backgroundColorForNewColor[3]},${backgroundColorForNewColor[4]})`)
                    optionSetting.appendChild(newColor)
                    document.addEventListener("click", (e) => {
                        if (e.target.className == "new-color") {
                            newColor.oninput = () => {
                                document.documentElement.style.setProperty("--main-color", newColor.value);
                                li.style.backgroundColor = newColor.value
                                newColor.onblur = () => {
                                    li.classList.add("active")
                                    sessionStorage.setItem("main-color", newColor.value);
                                    li.dataset.color = newColor.value;
                                    sessionStorage.setItem(`li${li.dataset.number}`, newColor.value)
                                    console.log(newColor.value)
                                    newColor.remove()
                                }

                            }
                        }
                    })
                }
                if (e.target.className == "default") {
                    console.log("goood")
                    changeColor.remove()

                    
                    // Second Option (Default Option)
                    if (optionSetting.lastChild.className == "new-color") {
                        optionSetting.lastChild.remove();
                    }
                    let resetColors = defaultColors.split("-")
                    console.log(resetColors)
                    for (let i = 0; i < resetColors.length;i++){
                        if (li.dataset.color2 == resetColors[i]) {
                            li.dataset.color = resetColors[i];
                            li.style.backgroundColor = resetColors[i];
                            li.classList.add("active");
                            sessionStorage.setItem(`li${li.dataset.number}`, resetColors[i]);
                            sessionStorage.setItem("main-color", resetColors[i]);
                            document.documentElement.style.setProperty("--main-color", resetColors[i])
                    }}
                }
            })

            // re set for main color
            document.documentElement.style.setProperty("--main-color", e.target.dataset.color);
            // add active class for target element
            e.target.classList.add("active")
            // Add Color In SessionStorage
            sessionStorage.setItem("main-color", e.target.dataset.color);
            e.target.dataset.color = e.target.dataset.color;
        })
    })   
  
    // Start Random Backgroud
    randomBacground.forEach((element) => {
        element.addEventListener("click", (e) => {
            randomBacground.forEach((e) => {
                e.classList.remove("active");
            })
            e.target.classList.add("active");
            sessionStorage.setItem("randobackground", e.target.getAttribute("data-randomBackground"))
            
            // condition for play or off random background
            if (e.target.getAttribute("data-randomBackground") == "yes") {
                backgroundOption = true;
                landing()
            } else {
                backgroundOption = false;
                clearInterval(backgroundInterval)
            }
        })
    })
    


    // End Random Backgroud
}setting()
// End Setting Box

var backgroundOption = true;
var backgroundInterval;
function landing() {
    let photos = ["landing6.jpg", "landing7.jpg", "landing8.jpg", "landing9.jpg"]
    let i = 0;
    backgroundInterval = setInterval(() => {
        landingPage.style = `
        background-image: url(../images/${photos[i]});`
        i++
        if (i == 4) {
            i = 0
        }
    },5000)
}


let color = document.getElementById("color");
color.oninput = () => {
    document.documentElement.style.setProperty("--main-color", color.value);
    color.onblur = () => {
        console.log(color.value)
        
    }

}
