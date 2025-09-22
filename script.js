// toogle bar

let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}
// scroll section

let sctions = document.querySelectorAll('section');
let navlinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    Selection.forEach(sec => {	
        let top = window.scrollY;	
        let offset = sec.offsetTop - 100;	
        let height = sec.offsetHeight;	
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height){
            // active navbar links

            navlinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a [herf*4='+ +']').classList.add('active');
            })

        }
    });

    // sticky header
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);
}