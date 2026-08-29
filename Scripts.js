// Navigation Mobile
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');
const navLinks = document.querySelectorAll('.nav-links li');

if (burger) {
    burger.addEventListener('click', () => {
        // Toggle Nav
        nav.classList.toggle('nav-active');
        
        // Burger Animation
        burger.classList.toggle('toggle');
    });
}

// Gestion du formulaire d'achat
const achatForm = document.getElementById('achatForm');
if (achatForm) {
    achatForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Récupération des données
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Validation
        if (!validateForm(data)) {
            return;
        }
        
        // Simulation d'envoi (à remplacer par un vrai backend)
        showSuccessMessage('achat');
        
        // Ici, vous pouvez ajouter:
        // - Envoi à un service comme Formspree
        // - Stockage dans Google Sheets
        // - Envoi d'email via EmailJS
        console.log('Données du formulaire:', data);
    });
}

// Gestion du formulaire de vente
const venteForm = document.getElementById('venteForm');
if (venteForm) {
    venteForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        if (!validateForm(data)) {
            return;
        }
        
        showSuccessMessage('vente');
        console.log('Données du formulaire:', data);
    });
}

// Validation du formulaire
function validateForm(data) {
    // Validation téléphone togolais
    const phoneRegex = /^(\+228)?[0-9]{8}$/;
    if (!phoneRegex.test(data.telephone.replace(/\s/g, ''))) {
        alert('Veuillez entrer un numéro de téléphone togolais valide (ex: +228 90 90 90 90)');
        return false;
    }
    
    // Validation montant minimum
    if (data.montant_xof && parseInt(data.montant_xof) < 5000) {
        alert('Le montant minimum est de 5,000 FCFA');
        return false;
    }
    
    return true;
}

// Affichage message de succès
function showSuccessMessage(type) {
    const message = type === 'achat' 
        ? '✅ Demande d\'achat soumise avec succès ! Nous vous contacterons bientôt pour finaliser la transaction.'
        : '✅ Demande de vente soumise avec succès ! Nous vous contacterons bientôt pour finaliser la transaction.';
    
    alert(message);
    
    // Reset form
    if (type === 'achat' && achatForm) {
        achatForm.reset();
    } else if (type === 'vente' && venteForm) {
        venteForm.reset();
    }
    
    // Redirection vers WhatsApp ou email (optionnel)
    // window.location.href = 'https://wa.me/228XXXXXXXX?text=Nouvelle demande...';
}

// Gestion du drag & drop pour les fichiers
const fileUpload = document.querySelector('.file-upload');
if (fileUpload) {
    const fileInput = document.getElementById('proof');
    
    fileUpload.addEventListener('click', () => {
        fileInput.click();
    });
    
    fileUpload.addEventListener('dragover', (e) => {
        e.preventDefault();
        fileUpload.style.borderColor = '#FF9500';
        fileUpload.style.background = 'rgba(255, 149, 0, 0.1)';
    });
    
    fileUpload.addEventListener('dragleave', () => {
        fileUpload.style.borderColor = '#e0e0e0';
        fileUpload.style.background = '';
    });
    
    fileUpload.addEventListener('drop', (e) => {
        e.preventDefault();
        fileUpload.style.borderColor = '#e0e0e0';
        fileUpload.style.background = '';
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            fileInput.files = files;
            updateFileName(files[0].name);
        }
    });
    
    fileInput.addEventListener('change', () => {
        if (fileInput.files.length > 0) {
            updateFileName(fileInput.files[0].name);
        }
    });
}

function updateFileName(filename) {
    const fileUpload = document.querySelector('.file-upload');
    fileUpload.innerHTML = `
        <i class="fas fa-check-circle" style="color: #00d4aa; font-size: 3rem; margin-bottom: 1rem;"></i>
        <p><strong>${filename}</strong></p>
        <p>Cliquez pour changer le fichier</p>
    `;
}

// Calcul automatique du montant en crypto (optionnel)
const montantInput = document.getElementById('montant-xof');
const cryptoSelect = document.getElementById('crypto');

if (montantInput && cryptoSelect) {
    // Taux de change approximatifs (à mettre à jour régulièrement)
    const rates = {
        bitcoin: 35000000, // 1 BTC = 35,000,000 FCFA (exemple)
        ethereum: 2200000,  // 1 ETH = 2,200,000 FCFA
        usdt: 600,          // 1 USDT = 600 FCFA
        bnb: 180000         // 1 BNB = 180,000 FCFA
    };
    
    cryptoSelect.addEventListener('change', updateCryptoAmount);
    montantInput.addEventListener('input', updateCryptoAmount);
    
    function updateCryptoAmount() {
        const crypto = cryptoSelect.value;
        const montant = parseFloat(montantInput.value);
        
        if (crypto && montant && rates[crypto]) {
            const cryptoAmount = (montant / rates[crypto]).toFixed(8);
            // Vous pouvez afficher ce montant dans un champ ou un span
            console.log(`Vous recevrez environ: ${cryptoAmount} ${crypto.toUpperCase()}`);
        }
    }
}

// Smooth scroll pour les ancres
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animation au scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observer les éléments à animer
document.querySelectorAll('.feature, .step').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});

// Protection basique contre le spam (optionnel)
const honeypot = document.createElement('input');
honeypot.type = 'text';
honeypot.name = 'website';
honeypot.style.display = 'none';
honeypot.tabIndex = -1;
honeypot.autocomplete = 'off';

document.querySelectorAll('form').forEach(form => {
    form.appendChild(honeypot.cloneNode());
});
