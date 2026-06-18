var tl = gsap.timeline({scrollTrigger: {
    trigger: ".about",
    start: "0% 95%",
    end: "70% 50%",
    scrub: 1,
    //markers: true
}})

tl.to("#cane", {
    xPercent: -50,  // इसे अपनी ज़रूरत के हिसाब से एडजस्ट कर सकते हो, जैसे -40 या -60
    rotate: 30,
    top: "90%",
    left: "20%",
    rotate: "30deg"
}, 'choclate')

tl.to("#choclate", {
    top: "120%",
    left: "23%"
}, 'choclate')

tl.to("#choclate2", {
    width: "25%",
    top: "110%",
    right: "10%",
    roate: "-15deg"
}, 'choclate')

tl.to("#almond1", {
    top: "160%",
    rotate: "130deg",
    left: "70%"
}, 'choclate')

tl.to("#almond2", {
    top: "160%",
    rotate: "130deg",
    left: "20%"
}, 'choclate')

var tl2 = gsap.timeline({
    scrollTrigger: {
        trigger: ".product",
        start: "top 80%",
        end: "top 20%",
        scrub: 1,
        // markers: true
    }
});

tl2.to("#cane", {
    left: "50%",
    xPercent: -50,
    y: 750,
    scale: 1,
    rotate: 0
}, "final" );

tl2.to("#choclate", {
    x: -200,
    y: 650,
    scale: 0.9
}, "final");

tl2.to("#choclate2", {
    x: 200,
    y: 650,
    scale: 0.9
}, "final");

tl2.to("#almond1", {
    x: -300,
    y: 700,
    rotate: 180,
    scale: 0.8
}, "final");

tl2.to("#almond2", {
    x: 300,
    y: 700,
    rotate: 180,
    scale: 0.8
}, "final");
