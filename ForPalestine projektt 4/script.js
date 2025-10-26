// script.js

console.log("Navigation loaded!");

// Dropdown-menu funktionalitet
const dropdowns = document.querySelectorAll('.dropdown');

dropdowns.forEach(dropdown => {
  const menu = dropdown.querySelector('.dropdown-menu');

  dropdown.addEventListener('mouseenter', () => {
    menu.classList.add('show');
  });

  dropdown.addEventListener('mouseleave', () => {
    menu.classList.remove('show');
  });
});


const kategoriContainer = document.querySelector(".kategori-container");
const leftBtn = document.getElementById("left-btn");
const rightBtn = document.getElementById("right-btn");

if (kategoriContainer && leftBtn && rightBtn) {
  leftBtn.addEventListener("click", () => {
    kategoriContainer.scrollBy({ left: -150, behavior: 'smooth' });
  });
  rightBtn.addEventListener("click", () => {
    kategoriContainer.scrollBy({ left: 150, behavior: 'smooth' });
  });
}


document.addEventListener("DOMContentLoaded", () => {
  const filterSektioner = document.querySelectorAll('.filter-sektion h4');
  filterSektioner.forEach(sektion => {
    sektion.addEventListener('click', () => {
      sektion.parentElement.classList.toggle('open');
    });
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const produkter = document.querySelectorAll('.produkt');
  const seMereBtn = document.getElementById('se-mere-btn');

  if (!produkter.length || !seMereBtn) return;

  let viste = 8;
  let seMereAktiv = true;

  function opdaterProdukter() {
    produkter.forEach((p, i) => {
      p.style.display = i < viste ? "block" : "none";
    });
  }

  
  opdaterProdukter();

  seMereBtn.addEventListener('click', () => {
    if (seMereAktiv) {
      viste = produkter.length;
      seMereBtn.textContent = "Se mindre";
    } else {
      viste = 8;
      seMereBtn.textContent = "Se mere";
    }
    seMereAktiv = !seMereAktiv;
    opdaterProdukter();
  });
});

const followBtn = document.querySelector('.follow-btn');
if (followBtn) {
  followBtn.addEventListener('click', () => {
    if (followBtn.textContent === 'FØLG') {
      followBtn.textContent = 'FØLGER';
      followBtn.style.backgroundColor = '#ccc';
      followBtn.style.color = '#333';
    } else {
      followBtn.textContent = 'FØLG';
      followBtn.style.backgroundColor = '#007A3D';
      followBtn.style.color = 'white';
    }
  });
}


const bruger = {
  navn: "Muhammed Ali",
  point: 120
};


bruger.point += 30;


console.log(`${bruger.navn} har nu ${bruger.point} point.`);


window.addEventListener("load", () => {
 
  if (window.location.pathname.includes("profil.html")) {
    alert(`Velkommen tilbage, ${bruger.navn}! Du har nu ${bruger.point} point.`);
  }
});

