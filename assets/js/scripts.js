function myFunction() {
    var copyText = document.getElementById("myInput");
    copyText.select();
    copyText.setSelectionRange(0, 99999);
    navigator.clipboard.writeText(copyText.value);

    var tooltip = document.getElementById("myTooltip");
    tooltip.innerHTML = "Copied";
}

function outFunc() {
    var tooltip = document.getElementById("myTooltip");
    tooltip.innerHTML = "Copy to clipboard";
}

// $(window).scroll(function () {
//     var sticky = $('.header'),
//         scroll = $(window).scrollTop();

//     if (scroll >= 100) sticky.addClass('fixed');
//     else sticky.removeClass('fixed');
// });

$(window).scroll(function () {
    if ($(this).scrollTop() > 600) {
        $(".scrollup").fadeIn();
    } else {
        $(".scrollup").fadeOut();
    }
})

$(".scrollup").click(function () {
    $("html, body").animate({
        scrollTop: 0
    }, 600);
    return false;
}) 

// stikcy header
const header = document.querySelectorAll('.header')
header.forEach(wrap => {

    let Lists = wrap.querySelectorAll('.nav-item')
    let links = wrap.querySelectorAll('.nav-link')
    let done = true;

    // change menu active
    Lists.forEach(list => {
        list.addEventListener('click', ()=>{
            done = false
            setTimeout(() => {                
                done = true  
            }, 500);
            for (let i = 0; i < Lists.length; i++) {
                Lists[i].querySelector('a').classList.remove('active')                
            }            
            list.querySelector('a').classList.add('active')  
        })
    });

    // Slide hide when click menu in mobile
    links.forEach((link, index) => {
        let hash = link.hash;
        if (hash) {            
            let target = document.querySelector(hash)
            let targetTop = target.getBoundingClientRect().top + window.scrollY

            let nextTargetTop = document.body.clientHeight

            if(links[index + 1].hash){
                nextTargetTop = document.querySelector(links[index + 1].hash).getBoundingClientRect().top + window.scrollY
            }    
            window.addEventListener('scroll', ()=>{
                if (window.scrollY > targetTop && window.scrollY < nextTargetTop  && !link.classList.contains('active') && done) {
                    for (let i = 0; i < links.length; i++) {
                        links[i].classList.remove('active')                
                    }                    
                    link.classList.add('active')  
                    console.log(link);
                }
            })
        }
        link.addEventListener('click', ()=>{
            document.querySelector('#navbarSupportedContent').classList.remove("show")
            document.querySelector('.navbar-toggler').classList.add("collapsed")
        })
    });


    let headerHeight = wrap.clientHeight
    let headerHolder = document.querySelector('.header-holder')
    headerHolder.style.height = headerHeight + 'px'
    window.addEventListener('scroll', ()=>{
        if (window.scrollY > headerHeight) {
            wrap.classList.add('sticky')
        }else{
            wrap.classList.remove('sticky')
        }
    })
});