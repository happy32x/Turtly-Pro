//Délai total de toutes les animations en millisecondes
const animationDelay_TURTLY_PRO = 8000;
//Constante victoire
const victory_TURTLY_PRO=document.getElementById("victory_TURTLY_PRO");
//Constante flash
const flash_TURTLY_PRO=document.querySelector(".flash_TURTLY_PRO");
//Constante messages
const messages_TURTLY_PRO = [
        { emoji:"🏆", texte:"La révision est le chemin vers la compétence !" },
        { emoji:"🎓", texte:"Excellent travail ! Continue comme ça." },
        { emoji:"🚀", texte:"Tu progresses à grande vitesse !" },
        { emoji:"💎", texte:"Chaque exercice te rend plus fort." },
        { emoji:"⭐", texte:"Encore une victoire !" },
        { emoji:"🔥",  texte:"Tu es en pleine série gagnante !" },
        { emoji:"🌟", texte:"Brillant ! Tu es sur la bonne voie." },
        { emoji:"🎯", texte:"Tu as atteint ton objectif !" },
        { emoji:"🏅", texte:"Félicitations pour ton succès !" },
        { emoji:"🥇", texte:"Tu es le champion de la révision !" },
        { emoji:"🎉", texte:"Célébrons cette réussite !" },
        { emoji:"💪", texte:"Ta persévérance paie !" },
        { emoji:"📚", texte:"Chaque page lue est un pas vers la maîtrise." },
        { emoji:"🧠", texte:"Ton cerveau est en pleine forme !" },
        { emoji:"🌈", texte:"La révision rend tout plus coloré !" },
        { emoji:"🎵", texte:"Chaque bonne réponse est une note de musique dans ta symphonie de succès !" },
        { emoji:"🏹", texte:"Tu as visé juste et touché le cœur du savoir !" },
        { emoji:"🛡️", texte:"Ta détermination est ton bouclier contre l'oubli !" },
        { emoji:"🌍", texte:"Chaque révision te rapproche de la maîtrise du monde !" },
        { emoji:"💡", texte:"Chaque idée que tu retiens est une lumière qui éclaire ton chemin !" },
        { emoji:"🎨", texte:"Chaque concept que tu comprends est une couleur dans le tableau de ton savoir !" },
        { emoji:"🏔️", texte:"Chaque sommet que tu atteins est une victoire sur l'oubli !" },
        { emoji:"🚴‍♂️", texte:"Chaque révision est un tour de pédale vers la maîtrise !" },
        { emoji:"🕹️", texte:"Chaque bonne réponse est un niveau franchi dans le jeu de la connaissance !" },
        { emoji:"🎬", texte:"Chaque révision est une scène dans le film de ton succès !" },
        { emoji:"🧩", texte:"Chaque concept que tu comprends est une pièce du puzzle de ton savoir !" },
        { emoji:"🌌", texte:"Chaque révision est une étoile qui brille dans l'univers de ton esprit !" },
        { emoji:"🛤️", texte:"Chaque révision est un rail qui te guide vers la gare de la compétence !" },
        { emoji:"🏰", texte:"Chaque concept que tu maîtrises est une pierre dans le château de ton savoir !" },
        { emoji:"🧗‍♂️", texte:"Chaque révision est une prise qui te permet de grimper vers le sommet de la connaissance !" },
        { emoji:"🛶", texte:"Chaque révision est une rame qui te propulse sur le fleuve de la maîtrise !" },
        { emoji:"🎢", texte:"Chaque bonne réponse est un tour de manège dans le parc d'attractions de ton esprit !" },
        { emoji:"🛸", texte:"Chaque révision est un vaisseau qui t'emmène vers les étoiles de la compétence !" },
        { emoji:"🏹", texte:"Chaque flèche que tu décoches est une cible atteinte dans le tir à l'arc de la connaissance !" },
        { emoji:"🧭", texte:"Chaque révision est une boussole qui te guide vers le trésor du savoir !" },
        { emoji:"🎁", texte:"Chaque bonne réponse est un cadeau que tu t'offres dans la boîte de la réussite !" },
        { emoji:"🛡️", texte:"Chaque révision est un bouclier qui te protège contre l'oubli !" },    
];

//Constante animations
const animations = [
    animationExplosion_TURTLY_PRO,
    //animationExplosion2_TURTLY_PRO,
    //animationLegendaire_TURTLY_PRO,
    //animationJackpot_TURTLY_PRO,
    //animationMegaJackpot_TURTLY_PRO,
    //animationArcEnCiel_TURTLY_PRO,
];

//Variable message
let message_TURTLY_PRO = messages_TURTLY_PRO[0];
//Variable animation
let animation = animations[0];
//Variable animationEnCours pour savoir si une animation est en cours
let animationEnCours_TURTLY_PRO = false;

//On clique sur le bouton pour lancer l'animation
function launch_Animation_Celebration_TURTLY_PRO(){

    //On ne fait rien si une animation est déjà en cours
    if(animationEnCours_TURTLY_PRO) return;
    animationEnCours_TURTLY_PRO = true;
    
    message_TURTLY_PRO = messages_TURTLY_PRO[Math.floor(Math.random()*messages_TURTLY_PRO.length)];
    animation = animations[Math.floor(Math.random()*animations.length)];

    //On change le message de victoire aléatoirement
    victory_TURTLY_PRO.innerHTML = `${message_TURTLY_PRO.emoji}<br>${message_TURTLY_PRO.texte}`;
    
    // Flash lumineux
    flash_TURTLY_PRO.animate([
        {opacity:0},
        {opacity:.6},
        {opacity:0}
    ],{
        duration:300
    });

    // Apparition du trophée
    victory_TURTLY_PRO.style.opacity=1;
    victory_TURTLY_PRO.style.transform="translate(-50%,-50%) scale(1.2)";
    setTimeout(()=>{
        victory_TURTLY_PRO.style.transform="translate(-50%,-50%) scale(1)";
    },250);
    setTimeout(()=>{
        victory_TURTLY_PRO.style.opacity=0;
        victory_TURTLY_PRO.style.transform="translate(-50%,-50%) scale(.4)";
        animationEnCours_TURTLY_PRO=false;
    },animationDelay_TURTLY_PRO);

    animation();
}

//Les packs d'animations
function animationExplosion_TURTLY_PRO(){
    confetti({
        particleCount:220,
        spread:180,
        startVelocity:55,
        origin:{y:0.65}
    });
    setTimeout(()=>{
        confetti({
            particleCount:180,
            angle:60,
            spread:70,
            origin:{x:0}
        });
        confetti({
            particleCount:180,
            angle:120,
            spread:70,
            origin:{x:1}
        });
    },300);
    setTimeout(()=>{
        confetti({
            particleCount:150,
            spread:360,
            ticks:250,
            gravity:.5,
            scalar:1.3,
            origin:{x:0.5,y:0}
        });
    },600);
}
function animationExplosion2_TURTLY_PRO(){
    confetti({

        particleCount:250,
        spread:180,
        startVelocity:60,
        origin:{y:0.65}

    });

    // ===========================
    // Double canon
    // ===========================

    setTimeout(()=>{

        confetti({

            particleCount:120,
            angle:60,
            spread:70,
            origin:{x:0}

        });

        confetti({

            particleCount:120,
            angle:120,
            spread:70,
            origin:{x:1}

        });

    },250);

    // ===========================
    // Pluie de confettis
    // ===========================

    const fin=Date.now()+3000;

    (function pluie(){

        confetti({

            particleCount:8,
            angle:60,
            spread:55,
            origin:{x:0}

        });

        confetti({

            particleCount:8,
            angle:120,
            spread:55,
            origin:{x:1}

        });

        if(Date.now()<fin){
            requestAnimationFrame(pluie);
        }

    })();

    // ===========================
    // Feux d'artifice aléatoires
    // ===========================

    const fireworks=setInterval(()=>{

        confetti({

            particleCount:80,
            spread:90,
            startVelocity:40,

            origin:{
                x:Math.random(),
                y:Math.random()*0.5
            }

        });

    },500);

    setTimeout(()=>{
        clearInterval(fireworks);
    },3000);
}
function animationLegendaire_TURTLY_PRO(){
    // ======================================
// 1. Explosion géante centrale
// ======================================

confetti({
    particleCount:350,
    spread:220,
    startVelocity:70,
    scalar:1.4,
    origin:{x:0.5,y:0.65}
});

// ======================================
// 2. Double canon
// ======================================

setTimeout(()=>{

    confetti({
        particleCount:180,
        angle:60,
        spread:70,
        startVelocity:65,
        origin:{x:0}
    });

    confetti({
        particleCount:180,
        angle:120,
        spread:70,
        startVelocity:65,
        origin:{x:1}
    });

},250);

// ======================================
// 3. Feux d'artifice aléatoires
// ======================================

const fireworks = setInterval(()=>{

    confetti({

        particleCount:120,

        spread:90,

        startVelocity:55,

        scalar:1.2,

        origin:{
            x:Math.random(),
            y:Math.random()*0.5
        }

    });

},350);

setTimeout(()=>{
    clearInterval(fireworks);
},3000);

// ======================================
// 4. Pluie de confettis
// ======================================

const end = Date.now()+4500;

(function rain(){

    confetti({

        particleCount:10,

        angle:60,

        spread:60,

        startVelocity:25,

        origin:{x:0}

    });

    confetti({

        particleCount:10,

        angle:120,

        spread:60,

        startVelocity:25,

        origin:{x:1}

    });

    if(Date.now()<end){

        requestAnimationFrame(rain);

    }

})();

// ======================================
// 5. Explosion finale à 4 secondes
// ======================================

setTimeout(()=>{

    confetti({

        particleCount:500,

        spread:360,

        startVelocity:90,

        scalar:1.7,

        origin:{x:0.5,y:0.5}

    });

},4000);
}
function animationJackpot_TURTLY_PRO(){
    confetti({
        particleCount:300,
        spread:200,
        startVelocity:80,
        origin:{y:0.65}
    });
    setTimeout(()=>{
        confetti({
            particleCount:250,
            angle:60,
            spread:80,
            origin:{x:0}
        });
        confetti({
            particleCount:250,
            angle:120,
            spread:80,
            origin:{x:1}
        });
    },400);
    setTimeout(()=>{
        confetti({
            particleCount:200,
            spread:360,
            ticks:300,
            gravity:.5,
            scalar:1.5,
            origin:{x:0.5,y:0}
        });
    },800);
}
function animationMegaJackpot_TURTLY_PRO(){
    // ======================================
// 1. Triple explosion de départ
// ======================================

confetti({
    particleCount:220,
    spread:100,
    startVelocity:70,
    scalar:1.4,
    colors:["#FFD700","#FFC107","#FFFFFF"],
    origin:{x:0.5,y:0.65}
});

setTimeout(()=>{

    confetti({
        particleCount:140,
        angle:60,
        spread:70,
        colors:["#FFD700","#FFA500","#FFFFFF"],
        origin:{x:0}
    });

    confetti({
        particleCount:140,
        angle:120,
        spread:70,
        colors:["#FFD700","#FFA500","#FFFFFF"],
        origin:{x:1}
    });

},250);


// ======================================
// 2. Explosion d'étoiles
// ======================================

setTimeout(()=>{

    confetti({

        particleCount:180,

        spread:360,

        startVelocity:45,

        scalar:1.6,

        shapes:["star"],

        colors:["#FFD700","#FFF176","#FFFFFF"],

        origin:{
            x:0.5,
            y:0.45
        }

    });

},700);


// ======================================
// 3. Feux d'artifice aléatoires
// ======================================

const jackpotFireworks = setInterval(()=>{

    confetti({

        particleCount:90,

        spread:90,

        startVelocity:55,

        scalar:1.3,

        colors:[
            "#FFD700",
            "#FF4081",
            "#00E5FF",
            "#7C4DFF",
            "#FFFFFF"
        ],

        origin:{
            x:Math.random(),
            y:Math.random()*0.5
        }

    });

},300);

setTimeout(()=>{
    clearInterval(jackpotFireworks);
},4500);


// ======================================
// 4. Tempête de confettis
// ======================================

const jackpotEnd = Date.now()+4500;

(function jackpotRain(){

    confetti({

        particleCount:12,

        angle:60,

        spread:55,

        startVelocity:30,

        scalar:1.1,

        origin:{x:0}

    });

    confetti({

        particleCount:12,

        angle:120,

        spread:55,

        startVelocity:30,

        scalar:1.1,

        origin:{x:1}

    });

    if(Date.now()<jackpotEnd){

        requestAnimationFrame(jackpotRain);

    }

})();


// ======================================
// 5. Super explosion finale
// ======================================

setTimeout(()=>{

    confetti({

        particleCount:650,

        spread:360,

        startVelocity:100,

        scalar:2,

        colors:[
            "#FFD700",
            "#FFFFFF",
            "#FF9800",
            "#FFF176"
        ],

        origin:{
            x:0.5,
            y:0.5
        }

    });

},4700);
}
function animationArcEnCiel_TURTLY_PRO(){
    // ======================================
// Palette Arc-en-ciel
// ======================================

const rainbow = [
    "#FF0000", // Rouge
    "#FF7F00", // Orange
    "#FFFF00", // Jaune
    "#00FF00", // Vert
    "#00BFFF", // Bleu
    "#4B0082", // Indigo
    "#9400D3"  // Violet
];


// ======================================
// 1. Explosion Arc-en-ciel
// ======================================

confetti({

    particleCount:300,

    spread:180,

    startVelocity:65,

    scalar:1.3,

    colors:rainbow,

    origin:{x:0.5,y:0.65}

});


// ======================================
// 2. Double canon Arc-en-ciel
// ======================================

setTimeout(()=>{

    confetti({

        particleCount:160,

        angle:60,

        spread:75,

        colors:rainbow,

        origin:{x:0}

    });

    confetti({

        particleCount:160,

        angle:120,

        spread:75,

        colors:rainbow,

        origin:{x:1}

    });

},300);


// ======================================
// 3. Étoiles multicolores
// ======================================

setTimeout(()=>{

    confetti({

        particleCount:180,

        spread:360,

        shapes:["star"],

        scalar:1.5,

        colors:rainbow,

        origin:{
            x:0.5,
            y:0.45
        }

    });

},800);


// ======================================
// 4. Feux d'artifice Arc-en-ciel
// ======================================

const rainbowFireworks = setInterval(()=>{

    confetti({

        particleCount:80,

        spread:90,

        startVelocity:50,

        scalar:1.2,

        colors:rainbow,

        origin:{
            x:Math.random(),
            y:Math.random()*0.45
        }

    });

},300);

setTimeout(()=>{

    clearInterval(rainbowFireworks);

},4500);


// ======================================
// 5. Cascade Arc-en-ciel
// ======================================

const end = Date.now()+5000;

(function rainbowRain(){

    confetti({

        particleCount:12,

        angle:60,

        spread:60,

        startVelocity:25,

        colors:rainbow,

        origin:{x:0}

    });

    confetti({

        particleCount:12,

        angle:120,

        spread:60,

        startVelocity:25,

        colors:rainbow,

        origin:{x:1}

    });

    if(Date.now()<end){

        requestAnimationFrame(rainbowRain);

    }

})();


// ======================================
// 6. Final Arc-en-ciel
// ======================================

setTimeout(()=>{

    confetti({

        particleCount:450,

        spread:360,

        startVelocity:85,

        scalar:1.8,

        colors:rainbow,

        origin:{
            x:0.5,
            y:0.5
        }

    });

},5200);
}