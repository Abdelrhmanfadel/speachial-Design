// Set Main Variablle
var landingPage = document.querySelector(".landing");
var sourceColor = document.querySelectorAll(".colors-list li");
var defaultColors = "#030202-#00bbfa-#ffffff-#3700ff-#fff714";
var gear = document.querySelector(".setting-box .togle");
var randomBacground = document.querySelectorAll(".random-background span");

// reload when click on logo
document.querySelector(".landing .header .logo").onclick = () => {
    window.location.reload();
}
// Check If sessionStorage Is Not Empetey
function checkSessionStorage() {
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
        document.querySelector(".setting-box .togle").classList.toggle("start");
    }
    let optionSetting = document.querySelector(".setting-box .option-setting");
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

    sourceColor.forEach(li => {
        li.addEventListener("click", (e) => {
            // remove class active
            sourceColor.forEach((e) => {
                e.classList.remove("active")
            })
            // remove new color div
            if (optionSetting.lastChild.className == "new-color") {
                optionSetting.lastChild.remove()
            }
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
                    document.documentElement.style.setProperty("--after-background", `conic-gradient(from 45deg, ${backgroundColorForNewColor[0]}, ${backgroundColorForNewColor[1]}, ${backgroundColorForNewColor[2]}, ${backgroundColorForNewColor[3]},${backgroundColorForNewColor[4]})`)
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
                                    newColor.remove()
                                }

                            }
                        }
                    })
                }
                if (e.target.className == "default") {
                    changeColor.remove()

                    
                    // Second Option (Default Option)
                    if (optionSetting.lastChild.className == "new-color") {
                        optionSetting.lastChild.remove();
                    }
                    let resetColors = defaultColors.split("-")
                    sourceColor.forEach((e) => {
                        if (e.classList.contains("active")) {
                            e.dataset.color = e.dataset.color2;
                            e.style.backgroundColor = e.dataset.color2;
                            document.documentElement.style.setProperty("--main-color", e.dataset.color2);
                            sessionStorage.setItem(`li${e.dataset.number}`, e.dataset.color2);
                            sessionStorage.setItem("main-color", e.dataset.color2);
                        }
                    })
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
    


}setting()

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

// End Random Backgroud
// End Setting Box
// Start menue
let menue = document.querySelector(".menue");
let linksList = document.querySelector(".menue .menue-links");

menue.onclick = (e) => {
    linksList.classList.toggle("open");
    menue.classList.toggle("click");
    e.stopPropagation()
    if (!menue.classList.contains("click")) {
        document.querySelector(".menue span:nth-child(2)").style.transition = "0.3s"
    } else {
        document.querySelector(".menue span:nth-child(2)").style.transition = "0.0s"
        
    }
}
linksList.onclick = (e) => {
    e.stopPropagation()
}


document.addEventListener("click", (e) => {
    console.log(e.target)
    if (e.target !== menue && e.target !== linksList) {
        if (menue.classList.contains("click") && linksList.classList.contains("open")) {
            menue.classList.remove("click");
            linksList.classList.remove("open");
        }
    }
})

// End menue
// Start Navigation Bullets

let allBullets = document.querySelectorAll(".nav-bullets ul li");
let links = document.querySelectorAll(".header .links li a");
let menueLinks = document.querySelectorAll(".menue .menue-links li a");
function easeyMove(ele) {
    
    ele.forEach(bulet => {
        bulet.addEventListener("click", (e) => {
            document.querySelector(e.target.dataset.session).scrollIntoView({
                behavior: "smooth"
            })
        })
    })
}
easeyMove(allBullets)
easeyMove(links)
easeyMove(menueLinks)
// End Navigation Bullets
// Start Show Bullets
let showBullets = document.querySelectorAll(".show-bullets span");
let bulletList = document.querySelector(".nav-bullets ul")

// Check sessionstorage
let checkBullets = sessionStorage.getItem("show-bullets")
if (sessionStorage.getItem("show-bullets") !== null) {
    showBullets.forEach(span => {
        span.classList.remove("active")
    })
    if (checkBullets == "yes") {
            document.querySelector(".show-bullets [data-option='block']").classList.add("active");
            document.querySelector(".nav-bullets").appendChild(bulletList)
        
    }
    if (checkBullets == "no") {
            document.querySelector(".show-bullets [data-option='none']").classList.add("active");
            bulletList.remove()
        
    }

        // if (checkBullets == "yes") {
        // } else {
        // }
}

showBullets.forEach(span => {
    span.addEventListener("click", (e) => {
        // remove active class
        showBullets.forEach(e => { e.classList.remove("active") });
        e.target.classList.add("active");
        if (e.target.dataset.option == "none") {
            document.querySelector(".nav-bullets ul").remove();
            sessionStorage.setItem("show-bullets", "no")
        } else {
            document.querySelector(".nav-bullets").appendChild(bulletList);
            sessionStorage.setItem("show-bullets", "yes")
        }
    })
})
// End Show Bullets

// Start Our Skills
let skills = document.querySelector(".our-skills");

window.onscroll = () => {
    // skills offset top
    let skillsOffSetTop = skills.offsetTop; // المستوي اللي بدأ منه العنصر من الصفحة
    // skills offset height
    let skillsOffSetHeight = skills.offsetHeight; // طول العنصر نفسه
    // window height
    let windowHeight = window.innerHeight; // ارتفاع صفحة الموقع 
    // window.innerHeight = 100vh
    let windowScrollTop = window.pageYOffset;
    let progress = document.querySelectorAll(".our-skills .progress span p");
        if (windowScrollTop > skillsOffSetTop + skillsOffSetHeight - windowHeight - 50) {
            progress.forEach((e) => {
                e.style.width = e.dataset.progress;
                e.innerHTML = e.dataset.progress;

            })
        } else if(windowScrollTop < skillsOffSetHeight){
            progress.forEach((e) => {
                e.style.width = "0"
            })
        }
    }
    

// End Our Skills

// Start Gallery

// Get image 
let image = document.querySelectorAll(".gallery .image-box");

image.forEach((e) => {
    e.addEventListener("click", (e) => {
        // Create Overlay Element
        let overlayGallery = document.createElement("div");

        // Add className
        overlayGallery.classList.add("overlay-gallery");

        // Append to the bodey
        document.body.appendChild(overlayGallery);

        // Create popup image
        let popupImage = document.createElement("div");
        // add class name
        popupImage.classList.add("popup-image")

        // Create heading
        if (e.target.children[0].alt != null) {
            let heading = document.createElement("h3");
            // create h3 text node
            let headingText = document.createTextNode(e.target.children[0].alt);
            // Append text node to heading
            heading.appendChild(headingText);
            // append heading to popup image
            popupImage.appendChild(heading);
        }
        // create img 
        let img = document.createElement("img");
        // Add src to img
        img.src = e.target.children[0].src;

        // append img to popup image
        popupImage.appendChild(img);

        // Create close button
        let closebtn = document.createElement("span");
        // Add className
        closebtn.classList.add("close")
        
        // create text node
        let closeText = document.createTextNode("X")
        closebtn.appendChild(closeText);
        // Append close button to popup image
        popupImage.appendChild(closebtn);



        // append popup image to the body
        document.body.appendChild(popupImage);

    })
})

document.body.addEventListener("click", (e) => {
    if (e.target.className == "close") {
        document.querySelector(".overlay-gallery").remove();
        document.querySelector(".popup-image").remove();
    }
})

// End Gallery

// Start Our-Feature

function OurFeature() {
    let boxes = document.querySelectorAll(".our-feature .content .box");
    boxes.forEach((e) => {
        e.addEventListener("click", (e) => {
            boxes.forEach((e) => {
                if (e.classList.contains("feat-clickable")) {
                    
                    e.classList.remove("feat-clickable")
                }
                })
            e.target.classList.add("feat-clickable")
            e.target.addEventListener("click", (e) => {
                e.target.classList.toggle("feat-clickable")
            })
        })
    })
}OurFeature()

// End Our-Feature