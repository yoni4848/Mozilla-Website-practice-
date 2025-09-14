const myImage = document.querySelector("img");
myImage.addEventListener("click", ()=>{
    const mySrc = myImage.getAttribute("src");
    if (mySrc == "/images/images (3)-removebg-preview.jpg"){
        myImage.setAttribute("src", "/images/mozill-close-up-removebg-preview.jpg");
    } else {
        myImage.setAttribute("src", "/images/images (3)-removebg-preview.jpg");
    }
});

const button = document.querySelector("button");
const heading = document.querySelector("h1");

function setName(){
    const name = prompt("Please enter your name");
    if (!name){
        setName();
    }else{
        localStorage.setItem("name", name);
        heading.textContent = `"Mozilla is Cool" - ${name}`;
    }
}

if(!localStorage.getItem("name")){
    setName();
} else{
    const storedName = localStorage.getItem("name");
    heading.textContent = `"Mozilla is cool" - ${storedName}`;
}
button.addEventListener("click", ()=>{
    setName();
});