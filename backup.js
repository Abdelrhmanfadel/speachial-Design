// Set Main Variablle
var landingPage = document.querySelector(".landing");
var sourceColor = document.querySelectorAll(".colors-list li");
var secondSourceColor = document.querySelectorAll(".option-setting .user-colors .colors-list li");
var gear = document.querySelector(".setting-box .togle");
var randomBacground = document.querySelectorAll(".random-background span");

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
    // Start Re Set Main Color
    sourceColor.forEach(li => {
        li.addEventListener("click", (e) => {
            let index = 0;
            if (sessionStorage.getItem("li0") !== "chocolate") {
                
                sourceColor.forEach((e) => {
                    e.dataset.color = sessionStorage.getItem(`li${index}`);
                    index++;
                    if(index == 5){index = 0}
                })
            }

            // remove class active
            sourceColor.forEach((e) => {
                e.classList.remove("active")
            })
            console.log(e.target.dataset.color)
            // re set for main color
            document.documentElement.style.setProperty("--main-color", e.target.dataset.color);
            // add active class for target element
            e.target.classList.add("active")
            // Add Color In SessionStorage
            sessionStorage.setItem("main-color", e.target.dataset.color);
            e.target.dataset.color = e.target.dataset.color;
        })
    })   
    // Start User main color

    let input = document.querySelector(".option-setting .user-colors input");
    let btn = document.querySelector(".option-setting .user-colors .fa-arrow-left");
    let ul = document.querySelector(".option-setting .user-colors .colors-list");
    let lis = document.querySelector(".option-setting .user-colors .colors-list li");

    // check if change default color or not
    let testnum = 0;
    if (sessionStorage.getItem("li0") == "chocolate") {
        // not change so set default colors in sessionStorage
        sourceColor.forEach((e) => {
            sessionStorage.setItem(`li${testnum}`, e.dataset.color);
            testnum++
        })
    } else {
        // colors change
        let i = 0;
        // set new colors in sessionStorage
        sourceColor.forEach((e) => {
            e.style.backgroundColor = sessionStorage.getItem(`li${i}`);
            i++;
            // add active class for color same main color
            if (e.style.backgroundColor == sessionStorage.getItem("main-color")) {
                e.classList.add("active")
            }
        })
    }
    testnum = 0;

    btn.onclick = () => {
        if (input.value !== "") {
            let arrColors = [];
            sourceColor.forEach((e) => {
                arrColors.push(e.dataset.color)
            });
            arrColors = arrColors.join("-");

            if (arrColors.includes(input.value) !== true) {
                sourceColor.item(testnum).style.backgroundColor = input.value;
                sourceColor.item(testnum).setAttribute("data-color", input.value);
                document.documentElement.style.setProperty("--main-color", input.value);
                
                sourceColor.forEach((e) => {
                    // add color to sessionStorage
                    sessionStorage.setItem(`li${testnum}`, input.value);
                    // change main color 
                    sessionStorage.setItem("main-color", input.value);
                    // remove active class from all colors
                    e.classList.remove("active");
                });
                // add active class to new color
                sourceColor.item(testnum).classList.add("active");
                testnum++;
                if (testnum == 4) {
                    testnum = 0;
                }

                input.value = "";
            } 

        }
    }
    // End User main color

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