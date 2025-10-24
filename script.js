$(document).ready(function () {
  console.log("jQuery is ready!");

  // Task 1: Selectors & CSS
  $("#text-id").text("Updated text using .text()");
  $(".text-class").html("<b>Updated with .html()</b>");
  $("div").css("color", "blue");

  // Task 2: Visibility Methods
  $("#hide-btn").click(() => $("#visibility-text").hide());
  $("#show-btn").click(() => $("#visibility-text").show());
  $("#toggle-btn").click(() => $("#visibility-text").toggle());

  // Task 3: Fade Methods
  $("#fadein-btn").click(() => $("#fade-image").fadeIn());
  $("#fadeout-btn").click(() => $("#fade-image").fadeOut());
  $("#fadetoggle-btn").click(() => $("#fade-image").fadeToggle());

  // Task 4: Slide Methods
  $("#slide-toggle-btn").click(() => $("#panel").slideToggle());

  // Task 5: Add & Remove Elements
  let counter = 1;
  $("#add-btn").click(() => {
    counter++;
    $("#item-list").append("<li>Item " + counter + "</li>");
  });
  $("#remove-btn").click(() => {
    $("#item-list li:last").remove();
  });

  // Task 6: Modifying Attributes
  $("#change-img-btn").click(() => {
    $("#attr-image").attr("src", "Neymar.jpg"); 
  });
  $("#change-link-btn").click(() => {
    $("#dynamic-link").attr("href", "https://ru.wikipedia.org/wiki/%D0%9D%D0%B5%D0%B9%D0%BC%D0%B0%D1%80").text("Wiki Neymar");
  })

  // Task 7: Form Interaction
  $("#name").on("input", () => {
    $("#live-name").text($("#name").val());
  });
  $("#email").on("input", () => {
    $("#live-email").text($("#email").val());
  });
});
  // Task 8: Basic Animation
  $("#animate-btn").click(function() {
    $("#animate-box").animate({
      left: '200px',
      width: '150px',
      height: '150px'
    }, 1000); 
  });

  // Task 9: Sequential Animations
  $("#sequence-btn").click(function() {
    const box = $("#sequence-box");
    box.animate({ left: '200px' }, 800)
       .animate({ top: '150px' }, 800)
       .animate({ width: '50px', height: '50px' }, 800)
       .animate({ left: '0px', top: '0px', width: '100px', height: '100px' }, 800);
  });

  // Task 10: Combined Animation
  $("#combined-btn").click(function() {
    $("#combined-box").animate({
      left: '150px',
      top: '50px',
      width: '120px',
      height: '120px',
      opacity: 0.5
    }, 1500);
  });
  // Task 11.1: Image Gallery
  $(".thumb").click(function() {
    $(".thumb").not(this).fadeTo(400, 0.4);
    $(this).fadeTo(400, 1.0).animate({ width: "200px", height: "130px" }, 400)
           .siblings().animate({ width: "120px", height: "80px" }, 400);
  });

  // Task 11.2: Accordion Menu
  $(".accordion-header").click(function() {
    $(".accordion-content").not($(this).next()).slideUp();
    $(this).next().slideToggle();
  });

  // Task 11.3: Bouncing Ball
  $("#bounce-btn").click(function() {
    const ball = $("#ball");
    ball.animate({ left: "340px" }, 600)
        .animate({ top: "150px" }, 300)
        .animate({ top: "80px" }, 300)
        .animate({ left: "10px" }, 600);
  });

