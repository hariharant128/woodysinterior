

// Dynamically load gallery images

  
  const gallery = document.getElementById("gallery");

  for (let i = 1; i <= 117; i++) {
    const img = document.createElement("img");
    img.src = `gallery/${i}.jpg`;
    img.className = "gallery-item reveal";
    img.onclick = () => openLightbox(i - 1);
    gallery.appendChild(img);
  }


// Mobile Menu Toggle


  function toggleMenu(){ document.getElementById('navLinks').classList.toggle('open'); }

  const galleryImages = document.querySelectorAll('.gallery-grid img');
  let currentIndex = 0;

  function openLightbox(index){
    currentIndex = index;
    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("lightbox-img").src = galleryImages[index].src;
  }

  function closeLightbox(){ document.getElementById("lightbox").style.display = "none"; }

  function changeImg(n){
    currentIndex = (currentIndex + n + galleryImages.length) % galleryImages.length;
    document.getElementById("lightbox-img").src = galleryImages[currentIndex].src;
  }

  /* Reveal Animation */
  const reveals=document.querySelectorAll('.reveal');
  function revealOnScroll(){
    reveals.forEach(el=>{
      const windowHeight=window.innerHeight;
      const elementTop=el.getBoundingClientRect().top;
      if(elementTop < windowHeight - 80) el.classList.add('visible');
    });
  }
  window.addEventListener('scroll', revealOnScroll); revealOnScroll();
