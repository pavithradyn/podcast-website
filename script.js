// --- 1. PARTICLES CONFIGURATION ---

particlesJS('particles-js', {
  "particles": {
    "number": {
      "value": 80,
      "density": {
        "enable": true,
        "value_area": 900
      }
    },

    "color": {
      "value": ["#8B5CF6", "#06B6D4", "#F59E0B"]
    },

    "shape": {
      "type": "circle"
    },

    "opacity": {
      "value": 0.6,
      "random": true
    },

    "size": {
      "value": 3,
      "random": true
    },

    "line_linked": {
      "enable": true,
      "distance": 180,
      "color": "#5b4d80",
      "opacity": 0.35,
      "width": 1.5
    },

    "move": {
      "enable": true,
      "speed": 2,
      "direction": "none",
      "random": true,
      "straight": false,
      "out_mode": "out"
    }
  },

  "interactivity": {
    "detect_on": "canvas",

    "events": {
      "onhover": {
        "enable": true,
        "mode": "grab"
      },

      "onclick": {
        "enable": true,
        "mode": "push"
      },

      "resize": true
    },

    "modes": {
      "grab": {
        "distance": 200,
        "line_linked": {
          "opacity": 0.7
        }
      },

      "push": {
        "particles_nb": 4
      }
    }
  },

  "retina_detect": true
});

// --- 2. DYNAMIC UNDERLINE LOGIC ---
const navLinks = document.querySelectorAll('.nav-links li a');
const underline = document.querySelector('.nav-underline');

function moveUnderline(e) {
    underline.style.width = `${e.offsetWidth}px`;
    underline.style.left = `${e.offsetLeft}px`;
}

navLinks.forEach(link => {
    link.addEventListener('mouseenter', (e) => moveUnderline(e.target));
});

// --- 3. DYNAMIC EPISODE GRID ENGINE ---
document.addEventListener("DOMContentLoaded", function(){

const episodeData = [

{ title:"Podcast 1", desc:"Adjustment!", id:"v4v83D7EzKM" },
{ title:"Podcast 2", desc:"Don’t Forget the Value!", id:"Yz1YrIEx-Hw" },
{ title:"Podcast 3", desc:"Trust the process!", id:"DzbjEPo0OO4" },


];

const grid = document.getElementById("dynamic-grid");

if(!grid) return;

episodeData.forEach(ep => {

const card = document.createElement("a");

card.href = `https://www.youtube.com/shorts/${ep.id}`;
card.target = "_blank";
card.className = "episode-card";

card.innerHTML = `
<div class="thumbnail-container">
<img src="./assets/images/pavithra-thumbnail.jpg">
</div>

<div class="card-content">
<h3>${ep.title}</h3>
<p>${ep.desc}</p>
</div>
`;

grid.appendChild(card);

});

});



// --- 4. VIDEO MODAL LOGIC ---
const modal = document.createElement('div');
modal.className = 'modal';
modal.innerHTML = `
    <div class="modal-content">
        <span class="close-modal">&times;</span>
        <div style="position:relative; padding-bottom:56.25%; height:0; overflow:hidden;">
            <iframe id="videoPlayer" style="position:absolute; top:0; left:0; width:100%; height:100%;" 
            src="" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>
        </div>
    </div>
`;
document.body.appendChild(modal);

function openModal(id) {
    const player = document.getElementById('videoPlayer');
    player.src = `https://www.youtube.com/embed/${id}?autoplay=1`;
    modal.style.display = 'block';
}

modal.querySelector('.close-modal').onclick = () => {
    modal.style.display = 'none';
    document.getElementById('videoPlayer').src = "";
};

// --- 5. GSAP SCROLL ANIMATIONS ---
if (typeof gsap !== "undefined") {

gsap.registerPlugin(ScrollTrigger);

gsap.from(".episode-card", {
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    scrollTrigger: {
        trigger: ".episode-grid",
        start: "top 80%"
    }
});

}

gsap.from(".about-glass", {
    scale: 0.9,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".about-glass",
        start: "top 85%"
    }
});