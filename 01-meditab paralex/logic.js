// let background = document.getElementById("nature")
// let hosital = document.getElementById("hospital")
// let doctors = document.getElementById("doctor")
// let left = document.getElementById("left")
// let right = document.getElementById("right")

// window.addEventListener('scroll' , ()=> {
//     let value = window.scrollY;
//     doctors.style.marginTop = value * 1.5 + 'px';
//     hosital.style.marginTop = value * -1.5 + 'px';
//     left.style.marginLeft = value * -1.5 + 'px';
//     right.style.marginLeft = value * 1.5 + 'px';
//     // right.style.top = value * 1.5 + 'px';
//     // right.style.left = value * 1.5 + 'px';
// });
let company = document.getElementById("company")
let background = document.getElementById("nature")
let hosital = document.getElementById("hospital")
let doctors = document.getElementById("doctor")
let left = document.getElementById("left")
let right = document.getElementById("right")

window.addEventListener('scroll', () => {
    let value = window.scrollY;
    // company.style.transform = `translateY(${value * 0.7}px)`
    doctors.style.transform = `translateY(${value * 1.5}px)`;
    hosital.style.transform = `translateY(${value * -1.5}px)`;
    left.style.transform = `translateX(${value * -1.5}px)`;
    right.style.transform = `translateX(${value * 1.5}px)`;
});