const h1 = document.querySelector("h1");
const throttleFunction = (func, delay) => {
    let prev = 0;
    return (...args) => {
        let now = new Date().getTime();
        if (now - prev > delay) {
            prev = now;
            return func(...args);
        }
    };
};
let images = [
    "./img1.avif",
    "./img2.avif",
    "./img3.avif",
    "./img4.avif",
    "./img5.avif",
    "./img6.avif",
    "./img7.avif",
    "./img8.avif",
]


h1.addEventListener(
    "mousemove",
    throttleFunction((dets) => {
        //your less repitition
        let maxAngle = 45;
        let distance = Math.random()*400
        let r1 = (Math.random() * maxAngle * 2) - maxAngle;
        let idx = Math.floor(Math.random()*images.length);
        let div = document.createElement("div");
        div.classList.add("imagediv");
        div.style.left = dets.x  + "px"
        div.style.top = dets.y - distance + "px"
        div.style.rotate = r1 + "deg"
        let img = document.createElement("img");
        img.setAttribute("src", images[idx]);
        div.appendChild(img)
        document.body.appendChild(div);


        gsap.to(img, {
            y: "0",
            ease: Power1,
            duration: 0.3
        })
        gsap.to(img, {
            y: "100%",
            ease: Power2,
            delay: 0.4
        })

        setTimeout(function () {
            div.remove();
        }, 2000)
    }, 300)
);


let cursor = document.querySelector(".cursor")
document.body.addEventListener("mousemove",function(dets){
        console.log("hii");
        
        cursor.style.left = dets.x + "px"
        cursor.style.top = dets.y + "px"
})