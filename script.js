
document.addEventListener("DOMContentLoaded", function(){
    let links = document.querySelectorAll("nav a");
    links.forEach(link=>{
        if(link.href === window.location.href){
            link.classList.add("active");
        }
    });
});
