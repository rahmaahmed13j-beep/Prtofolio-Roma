document.addEventListener("DOMContentLoaded", function(){
  var menuBtn = document.getElementById("menuBtn");
  var navLinks = document.getElementById("navLinks");
  if(menuBtn && navLinks){
    menuBtn.addEventListener("click", function(){ navLinks.classList.toggle("open"); });
    navLinks.querySelectorAll("a").forEach(function(a){
      a.addEventListener("click", function(){ navLinks.classList.remove("open"); });
    });
  }

  // اسم رحمة - بيتكتب حرف حرف - من غير علامة |
  var rahmaEl = document.getElementById("rahmaTyping");
  if(rahmaEl){
    var rahmaWord = "Rahma Ahmed";
    var i = 0;
    rahmaEl.textContent = "";
    function writeRahma(){
      if(i < rahmaWord.length){
        rahmaEl.textContent += rahmaWord[i];
        i++;
        setTimeout(writeRahma, 150);
      }
    }
    writeRahma();
  }

  // I create - بتتكتب بردو
  var words = ["beautiful websites", "landing pages", "personal brands", "digital experiences"];
  var wordIndex = 0, charIndex = 0, isDeleting = false;
  var typingEl = document.getElementById("typing");
  if(typingEl){
    function typeEffect(){
      var currentWord = words[wordIndex];
      if(!isDeleting){
        typingEl.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        if(charIndex === currentWord.length){ isDeleting = true; setTimeout(typeEffect, 1600); return; }
        setTimeout(typeEffect, 90);
      } else {
        typingEl.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        if(charIndex === 0){ isDeleting = false; wordIndex = (wordIndex + 1) % words.length; }
        setTimeout(typeEffect, 45);
      }
    }
    setTimeout(typeEffect, 2000);
  }

  var form = document.getElementById("contactForm");
  if(form){
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var msg = document.getElementById("successMsg");
      if(msg) msg.style.display = "block";
      this.reset();
      setTimeout(function(){ if(msg) msg.style.display = "none"; }, 4000);
    });
  }

  document.querySelectorAll(".service-card, .skill-box, .process-card, .project-card").forEach(function(card){
    card.addEventListener("click", function(){
      card.style.boxShadow = "0 0 0 2px #F5D67B, 0 25px 50px rgba(212,175,55,0.45)";
      setTimeout(function(){ card.style.boxShadow = ""; }, 600);
    });
  });
});
