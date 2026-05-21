<!DOCTYPE html>
<html lang="fr" dir="ltr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Auto-École ADIR – مجموعة مدارس العرساوي لتعليم السياقة</title>
<meta name="description" content="Auto-École ADIR – La meilleure auto-école de la région. Formation permis A, B, C, D, EB. Taux de réussite exceptionnel. Beni Mellal, Maroc.">
<meta name="keywords" content="auto école, permis de conduire, Beni Mellal, Maroc, permis B, permis moto, formation conduite, ADIR">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;700&family=Cairo:wght@400;600;700;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" integrity="sha512-iecdLmaskl7CVJkEZSMUkrQ6usKGiToErCn+21crY6+pDvCfAicJ5w0rs4G4B5Z1ocX4UZuchqkeQFfIPdqqxQ==" crossorigin="anonymous" referrerpolicy="no-referrer" />
<link rel="stylesheet" href="style.css">
</head>
<body>

<!-- SPLASH SCREEN -->
<div id="splash">
  <div class="splash-content">
    <div class="splash-logo">
      <img src="img/img-2.jpeg" alt="Auto-École ADIR Logo" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">
    </div>
    <div class="splash-brand">
      <span class="splash-name">Auto-École ADIR</span>
      <span class="splash-verified" title="Compte vérifié">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10" fill="#1877F2"/>
          <path d="M7 12l3 3 5-6" stroke="white" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
    </div>
    <div class="splash-sub" id="splash-sub">Votre Permis, Notre Fierté</div>
    <div class="splash-tagline">مدرسة السياقة المتميزة</div>
  </div>
</div>

<!-- MOBILE MENU -->
<div class="mobile-menu" id="mobileMenu" onclick="handleMenuClick(event)">
  <button class="mobile-menu-close" onclick="closeMobile()" aria-label="Fermer" style="min-width:56px;width:56px;height:56px;border-radius:50%;font-size:1.5rem;">✕</button>
  <a href="#about" onclick="closeMobile()" data-fr="À propos" data-ar="من نحن">À propos</a>
  <a href="#permis" onclick="closeMobile()" data-fr="Nos Permis" data-ar="رخص القيادة">Nos Permis</a>
  <a href="#why" onclick="closeMobile()" data-fr="Pourquoi Nous" data-ar="لماذا نحن">Pourquoi Nous</a>
  <a href="#testimonials" onclick="closeMobile()" data-fr="Avis Clients" data-ar="آراء العملاء">Avis Clients</a>
  <a href="#contact" onclick="closeMobile()" data-fr="Contact" data-ar="اتصل بنا">Contact</a>
</div>

<!-- NAVBAR -->
<nav id="navbar">
  <a href="#" class="nav-logo" id="navLogo" style="display:flex;align-items:center;gap:10px;text-decoration:none;">
      <span class="nav-logo-icon" style="display:inline-flex;width:42px;height:42px;flex-shrink:0;border-radius:50%;overflow:hidden;">
        <img src="img/img-2.jpeg" alt="ADIR" style="width:100%;height:100%;object-fit:cover;">
      </span>
      <span style="display:inline-flex;align-items:center;gap:8px;line-height:1;">
        <span style="color:var(--red);font-family:'Playfair Display',serif;font-weight:900;font-size:1.5em;letter-spacing:1px;">ADIR</span>
        <span class="nav-verified" style="width:22px;height:22px;display:inline-block;flex-shrink:0;" title="Compte vérifié">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block;">
            <defs>
              <linearGradient id="verifiedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#1877F2"/>
                <stop offset="100%" stop-color="#0056B3"/>
              </linearGradient>
            </defs>
            <circle cx="12" cy="12" r="10" fill="url(#verifiedGrad)"/>
            <path d="M7 12l3 3 5-6" stroke="white" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </span>
      </span>
    </a>
  <ul class="nav-links">
    <li><a href="#about" data-fr="À propos" data-ar="من نحن">À propos</a></li>
    <li><a href="#permis" data-fr="Nos Permis" data-ar="رخص القيادة">Nos Permis</a></li>
    <li><a href="#why" data-fr="Pourquoi Nous" data-ar="لماذا نحن">Pourquoi Nous</a></li>
    <li><a href="#testimonials" data-fr="Avis" data-ar="آراء">Avis</a></li>
    <li><a href="#contact" data-fr="Contact" data-ar="اتصل">Contact</a></li>
  </ul>
  <div class="nav-actions">
    <button class="lang-toggle" id="langToggle" onclick="toggleLang()">العربية</button>
    <button class="hamburger" id="hamburgerBtn" onclick="toggleMobile()" aria-label="Menu">
      <span></span><span></span><span></span>
      <span class="hamburger-close" aria-hidden="true">✕</span>
    </button>
  </div>
</nav>

<!-- HERO -->
<section class="hero" id="home">
  <div class="hero-content">
    <div class="hero-badge">
      🏆 <span data-fr="N°1 de la Région" data-ar="الأول في المنطقة">N°1 de la Région</span>
    </div>
    <h1 class="hero-title">
      <span class="highlight" data-fr="Auto-École" data-ar="مدرسة">Auto-École</span>
      <span style="display:inline-flex;align-items:center;gap:8px;vertical-align:middle;">
        <span class="accent-red" style="display:inline-flex;align-items:center;gap:8px;">
          <span>ADIR</span>
          <span style="width:clamp(22px,3vw,32px);height:clamp(22px,3vw,32px);display:inline-block;flex-shrink:0;" title="Compte vérifié">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block;">
              <defs>
                <linearGradient id="heroVerifiedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#1877F2"/>
                  <stop offset="100%" stop-color="#0056B3"/>
                </linearGradient>
              </defs>
              <circle cx="12" cy="12" r="10" fill="url(#heroVerifiedGrad)"/>
              <path d="M7 12l3 3 5-6" stroke="white" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
        </span>
      </span><br>
      <span data-fr="Votre Permis, Notre Fierté" data-ar="رخصتك، فخرنا">Votre Permis, Notre Fierté</span>
    </h1>
    <p class="hero-sub" data-fr="Auto-École ADIR – L'excellence de la formation à la conduite à Beni Mellal. Toutes catégories : A · B · C · D · E. Moniteurs qualifiés, taux de réussite exceptionnel." data-ar="مجموعة مدارس العرساوي لتعليم السياقة ببني ملال. جميع الأصناف: A · B · C · D · E. مدربون مؤهلون ونسبة نجاح مرتفعة.">
      Auto-École ADIR – L'excellence de la formation à la conduite à Beni Mellal. Toutes catégories : A · B · C · D · E.
    </p>
    <div class="hero-stats">
      <div style="width:100%; display:flex; justify-content:center; margin-bottom: 1.5rem;">
        <a href="#permis" class="btn-outline" style="font-size:1rem; padding:14px 34px;">
          🎓 <span data-fr="Découvrir Nos Permis" data-ar="اكتشف رخصنا">Découvrir Nos Permis</span>
        </a>
      </div>
      <div class="stat-item">
        <div class="stat-num">3000+</div>
        <div class="stat-label" data-fr="Permis Obtenus" data-ar="رخص محصل عليها">Permis Obtenus</div>
      </div>
      <div class="stat-item">
        <div class="stat-num">95%</div>
        <div class="stat-label" data-fr="Taux de Réussite" data-ar="معدل النجاح">Taux de Réussite</div>
      </div>
      <div class="stat-item">
        <div class="stat-num">9+</div>
        <div class="stat-label" data-fr="Ans d'Expertise" data-ar="سنوات الخبرة">Ans d'Expertise</div>
      </div>
    </div>
  </div>
</section>

<!-- TRUST BAR -->
<div class="trust-bar">
  <div class="trust-items">
    <div class="trust-item"><span class="ti">✓</span> <span data-fr="Établissement Agréé" data-ar="مؤسسة معتمدة">Établissement Agréé</span></div>
    <div class="trust-item"><span class="ti">✓</span> <span data-fr="Moniteurs Certifiés" data-ar="مدربون معتمدون">Moniteurs Certifiés</span></div>
    <div class="trust-item"><span class="ti">✓</span> <span data-fr="Véhicules Modernes" data-ar="مركبات حديثة">Véhicules Modernes</span></div>
    <div class="trust-item"><span class="ti">✓</span> <span data-fr="Accompagnement Jusqu'à la Réussite" data-ar="مرافقة حتى النجاح">Accompagnement Jusqu'à la Réussite</span></div>
  </div>
</div>

<!-- ABOUT -->
<section class="about" id="about">
  <div class="container">
    <div class="about-grid">
      <div class="about-visual">
        <div class="about-img-block">
          <span class="about-emoji">🚗</span>
          <div class="about-badge">
            <div class="about-badge-num">9+</div>
            <div class="about-badge-label" data-fr="Ans d'Expertise" data-ar="سنوات الخبرة">Ans d'Expertise</div>
          </div>
        </div>
      </div>
      <div>
        <div class="section-tag" data-fr="À Propos de Nous" data-ar="من نحن">À Propos de Nous</div>
        <h2 class="section-title">
          <span data-fr="La Formation" data-ar="التكوين">La Formation</span><br>
          <span data-fr="d'Excellence" data-ar="المتميز">d'Excellence</span>
        </h2>
        <p class="section-sub" data-fr="Située à Béni Mellal, Auto-École ADIR vous accompagne dans l'obtention de toutes les catégories de permis de conduire. Avec 9 ans d'expérience, un taux de réussite de 99 % et plus de 900 candidats formés, notre établissement est une référence en matière de formation routière." data-ar="تقع Auto-École ADIR في بني ملال، وترافقكم في الحصول على جميع أصناف رخص القيادة. بفضل 9 سنوات من الخبرة، ونسبة نجاح 99%، وأكثر من 900 مرشح تم تكوينهم، تُعد مؤسستنا مرجعاً في مجال التكوين على الطريق.">
          Située à Béni Mellal, Auto-École ADIR vous accompagne dans l'obtention de toutes les catégories de permis de conduire. Avec 9 ans d'expérience, un taux de réussite de 99 % et plus de 900 candidats formés, notre établissement est une référence en matière de formation routière.
        </p>
        <div class="about-points">
          <div class="about-point">
            <span class="about-point-icon">🏆</span>
            <div>
              <h4 data-fr="Leaders du Marché Local" data-ar="رواد السوق المحلي">Leaders du Marché Local</h4>
              <p data-fr="Plus de 3000 permis obtenus avec un taux de réussite exceptionnel." data-ar="أكثر من 3000 رخصة محصل عليها بنسبة نجاح مرتفعة.">Plus de 3000 permis obtenus avec un taux de réussite exceptionnel.</p>
            </div>
          </div>
          <div class="about-point">
            <span class="about-point-icon">👨‍🏫</span>
            <div>
              <h4 data-fr="Équipe Pédagogique d'Élite" data-ar="فريق تربوي متميز">Équipe Pédagogique d'Élite</h4>
              <p data-fr="Moniteurs certifiés dévoués à votre réussite." data-ar="مدربون معتمدون مكرسون لنجاحكم.">Moniteurs certifiés dévoués à votre réussite.</p>
            </div>
          </div>
          <div class="about-point">
            <span class="about-point-icon">🎯</span>
            <div>
              <h4 data-fr="Méthode Pédagogique Moderne" data-ar="منهجية تربوية حديثة">Méthode Pédagogique Moderne</h4>
              <p data-fr="Approche innovante alliant théorie et pratique." data-ar="نهج مبتكر يجمع بين النظرية والتطبيق.">Approche innovante alliant théorie et pratique.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- PERMIS -->
<section id="permis" style="background:white">
  <div class="container">
    <div class="reveal" style="text-align:center; max-width:700px; margin:0 auto">
      <div class="section-tag" data-fr="Nos Formations" data-ar="تكويناتنا">Nos Formations</div>
      <h2 class="section-title" data-fr="Choisissez Votre <span>Permis</span>" data-ar="اختر <span>رخصتك</span>">Choisissez Votre <span>Permis</span></h2>
      <p class="section-sub" style="margin: 0 auto" data-fr="Toutes les catégories de permis disponibles. Choisissez celle qui vous correspond." data-ar="جميع أصناف الرخص متوفرة. اختر ما يناسبك.">Toutes les catégories de permis disponibles. Choisissez celle qui vous correspond.</p>
    </div>
    <div class="permis-grid reveal">
      <div class="permis-card pc-card-a">
        <div class="pc-letter">A</div>
        <div class="pc-name" data-fr="Permis Moto" data-ar="رخصة الدراجة النارية">Permis Moto</div>
        <div class="pc-desc" data-fr="Deux-roues motorisés. Liberté garantie." data-ar="الدراجات النارية. حرية مضمونة.">Deux-roues motorisés. Liberté garantie.</div>
        <a href="https://wa.me/212668505991?text=Bonjour, je souhaite des informations sur le Permis A (moto)." target="_blank" class="pc-btn">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
          <span data-fr="Infos WhatsApp" data-ar="معلومات واتساب">Infos WhatsApp</span>
        </a>
      </div>
      <div class="permis-card pc-card-b">
        <div class="pc-letter">B</div>
        <div class="pc-name" data-fr="Permis Voiture" data-ar="رخصة السيارة">Permis Voiture</div>
        <div class="pc-desc" data-fr="Le plus demandé. Voiture de tourisme." data-ar="الأكثر طلباً. سيارة سياحة.">Le plus demandé. Voiture de tourisme.</div>
        <a href="https://wa.me/212668505991?text=Bonjour, je souhaite des informations sur le Permis B (voiture)." target="_blank" class="pc-btn">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
          <span data-fr="Infos WhatsApp" data-ar="معلومات واتساب">Infos WhatsApp</span>
        </a>
      </div>
      <div class="permis-card pc-card-c">
        <div class="pc-letter">C</div>
        <div class="pc-name" data-fr="Permis Camion" data-ar="رخصة الشاحنة">Permis Camion</div>
        <div class="pc-desc" data-fr="Poids lourds. Une nouvelle carrière." data-ar="الشاحنات الثقيلة. مهنة جديدة.">Poids lourds. Une nouvelle carrière.</div>
        <a href="https://wa.me/212668505991?text=Bonjour, je souhaite des informations sur le Permis C (camion)." target="_blank" class="pc-btn">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
          <span data-fr="Infos WhatsApp" data-ar="معلومات واتساب">Infos WhatsApp</span>
        </a>
      </div>
      <div class="permis-card pc-card-d">
        <div class="pc-letter">D</div>
        <div class="pc-name" data-fr="Transport Voyageurs" data-ar="نقل المسافرين">Transport Voyageurs</div>
        <div class="pc-desc" data-fr="Bus et transport de personnes. Formation spécialisée." data-ar="الحافلات ونقل الأشخاص. تكوين متخصص.">Bus et transport de personnes. Formation spécialisée.</div>
        <a href="https://wa.me/212668505991?text=Bonjour, je souhaite des informations sur le Permis D (transport voyageurs)." target="_blank" class="pc-btn">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
          <span data-fr="Infos WhatsApp" data-ar="معلومات واتساب">Infos WhatsApp</span>
        </a>
      </div>
      <div class="permis-card pc-card-ec">
        <div class="pc-letter">EC</div>
        <div class="pc-name" data-fr="Permis EC - Remorque" data-ar="رخصة EC - المقطورة">Permis EC - Remorque</div>
        <div class="pc-desc" data-fr="Conduite de poids lourds avec remorque." data-ar="قيادة الشاحنات الثقيلة بمقطورة.">Conduite de poids lourds avec remorque.</div>
        <a href="https://wa.me/212668505991?text=Bonjour, je souhaite des informations sur le Permis EC (remorque)." target="_blank" class="pc-btn">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
          <span data-fr="Infos WhatsApp" data-ar="معلومات واتساب">Infos WhatsApp</span>
        </a>
      </div>
  </div>
</section>

<!-- COUNTERS -->
<section class="counters">
  <div class="container">
    <div class="counters-grid">
      <div class="counter-item reveal">
        <div class="counter-num"><span class="count" data-target="3000">0</span><span>+</span></div>
        <div class="counter-label" data-fr="Permis Obtenus" data-ar="رخص محصل عليها">Permis Obtenus</div>
      </div>
      <div class="counter-item reveal">
        <div class="counter-num"><span class="count" data-target="95">0</span><span>%</span></div>
        <div class="counter-label" data-fr="Taux de Réussite" data-ar="معدل النجاح">Taux de Réussite</div>
      </div>
      <div class="counter-item reveal">
        <div class="counter-num"><span class="count" data-target="400">0</span><span>+</span></div>
        <div class="counter-label" data-fr="Diplômés l'An Dernier" data-ar="خريجو العام الماضي">Diplômés l'An Dernier</div>
      </div>
      <div class="counter-item reveal">
        <div class="counter-num"><span class="count" data-target="9">0</span><span>+</span></div>
        <div class="counter-label" data-fr="Ans d'Expertise" data-ar="سنوات الخبرة">Ans d'Expertise</div>
      </div>
    </div>
  </div>
</section>

<!-- WHY US -->
<section id="why" style="background:white">
  <div class="container">
    <div class="reveal" style="text-align:center; margin-bottom:0">
      <div class="section-tag" data-fr="Nos Avantages" data-ar="مميزاتنا">Nos Avantages</div>
      <h2 class="section-title" data-fr="Pourquoi Choisir <span>ADIR ?</span>" data-ar="لماذا تختار <span>ADIR؟</span>">Pourquoi Choisir <span>ADIR ?</span></h2>
    </div>
    <div class="why-grid">
      <div class="why-card reveal"><div class="why-icon">🏆</div>
        <h3 data-fr="Taux de Réussite Exceptionnel" data-ar="معدل نجاح استثنائي">Taux de Réussite Exceptionnel</h3>
        <p data-fr="95% de nos élèves réussissent leur permis." data-ar="95% من طلابنا ينجحون في رخصتهم.">95% de nos élèves réussissent leur permis.</p>
      </div>
      <div class="why-card reveal"><div class="why-icon">🚗</div>
        <h3 data-fr="Véhicules Modernes & Sécurisés" data-ar="مركبات حديثة وآمنة">Véhicules Modernes & Sécurisés</h3>
        <p data-fr="Flotte récente, bien entretenue et équipée." data-ar="أسطول حديث ومُصان جيداً ومجهز.">Flotte récente, bien entretenue et équipée.</p>
      </div>
      <div class="why-card reveal"><div class="why-icon">👨‍🏫</div>
        <h3 data-fr="Moniteurs Expérimentés" data-ar="مدربون ذوو خبرة">Moniteurs Expérimentés</h3>
        <p data-fr="Équipe qualifiée, patiente et dévouée." data-ar="فريق مؤهل وصبور ومتفانٍ.">Équipe qualifiée, patiente et dévouée.</p>
      </div>
      <div class="why-card reveal"><div class="why-icon">🕐</div>
        <h3 data-fr="Horaires Flexibles" data-ar="مواعيد مرنة">Horaires Flexibles</h3>
        <p data-fr="Créneaux adaptés à votre emploi du temps." data-ar="مواعيد تتناسب مع جدولك الزمني.">Créneaux adaptés à votre emploi du temps.</p>
      </div>
      <div class="why-card reveal"><div class="why-icon">🎓</div>
        <h3 data-fr="Accompagnement Personnalisé" data-ar="مرافقة شخصية">Accompagnement Personnalisé</h3>
        <p data-fr="Suivi individuel jusqu'à la réussite." data-ar="متابعة فردية حتى النجاح.">Suivi individuel jusqu'à la réussite.</p>
      </div>
      <div class="why-card reveal"><div class="why-icon">📋</div>
        <h3 data-fr="Formation Complète & Reconnue" data-ar="تكوين شامل ومعترف به">Formation Complète & Reconnue</h3>
        <p data-fr="Programme officiel complet et reconnu." data-ar="برنامج رسمي شامل ومعترف به.">Programme officiel complet et reconnu.</p>
      </div>
    </div>
  </div>
</section>

<!-- TESTIMONIALS -->
<section class="testimonials" id="testimonials">
  <div class="container">
    <div class="reveal" style="text-align:center">
      <div class="section-tag" data-fr="Avis Google" data-ar="آراء جوجل">Avis Google</div>
      <h2 class="section-title" data-fr="Ce Que Disent <span>Nos Élèves</span>" data-ar="ما يقوله <span>طلابنا</span>">Ce Que Disent <span>Nos Élèves</span></h2>
    </div>
    <div class="testimonials-grid">

      <div class="testi-card reveal">
        <div class="testi-stars">★★★★★</div>
        <p class="testi-text">تنصحكم باحسن مدرسة لتعليم السياقة و احسن مدرس سي ايوب مشاء الله الله يوفقك.</p>
        <div class="testi-author">
          <div class="testi-avatar">Y</div>
          <div>
            <div class="testi-name">Yassine Chakou</div>
            <div class="testi-meta">⭐ Google Review</div>
          </div>
        </div>
      </div>

      <div class="testi-card reveal">
        <div class="testi-stars">★★★★★</div>
        <p class="testi-text">ahasn euto ecole fi bni malal 3and khoya ayoub.</p>
        <div class="testi-author">
          <div class="testi-avatar">M</div>
          <div>
            <div class="testi-name">maghrabi ftürkiya</div>
            <div class="testi-meta">⭐ Google Review</div>
          </div>
        </div>
      </div>

      <div class="testi-card reveal">
        <div class="testi-stars">★★★★★</div>
        <p class="testi-text">أحسن مدرسة سياقة في بني ملال تقدر تعلم فيها جميع أنواع الأصناف و تحية لسي أيوب من هاد المنبر و أحسن تعامل تقدر تشوفوا و طريقة كفاش كتوصل المعلومة ❤️❤️</p>
        <div class="testi-author">
          <div class="testi-avatar">W</div>
          <div>
            <div class="testi-name">Walid Jawhari</div>
            <div class="testi-meta">⭐ Google Review</div>
          </div>
        </div>
      </div>

      <div class="testi-card reveal">
        <div class="testi-stars">★★★★★</div>
        <p class="testi-text">Des moniteurs à la hauteur, je recommande cette école.</p>
        <div class="testi-author">
          <div class="testi-avatar">A</div>
          <div>
            <div class="testi-name">Anasse Aqihar</div>
            <div class="testi-meta">⭐ Google Review</div>
          </div>
        </div>
      </div>

      <div class="testi-card reveal">
        <div class="testi-stars">★★★★★</div>
        <p class="testi-text">أحسن مدرسة لتعليم الصياقة ❤️</p>
        <div class="testi-author">
          <div class="testi-avatar">A</div>
          <div>
            <div class="testi-name">AYOUB F F</div>
            <div class="testi-meta">⭐ Google Review</div>
          </div>
        </div>
      </div>

      <div class="testi-card reveal">
        <div class="testi-stars">★★★★★</div>
        <p class="testi-text">احسن مدرسة في المغرب 🫶♥️</p>
        <div class="testi-author">
          <div class="testi-avatar">I</div>
          <div>
            <div class="testi-name">Ilyass najeh</div>
            <div class="testi-meta">⭐ Google Review</div>
          </div>
        </div>
      </div>

      <div class="testi-card reveal">
        <div class="testi-stars">★★★★★</div>
        <p class="testi-text">احسن مدرسة تحياتي 🚗🏍️🫡</p>
        <div class="testi-author">
          <div class="testi-avatar">R</div>
          <div>
            <div class="testi-name">Rida Reda</div>
            <div class="testi-meta">⭐ Google Review</div>
          </div>
        </div>
      </div>

      <div class="testi-card reveal">
        <div class="testi-stars">★★★★★</div>
        <p class="testi-text">Bonne courage auto école adir ♥️</p>
        <div class="testi-author">
          <div class="testi-avatar">W</div>
          <div>
            <div class="testi-name">Wassim Wassim</div>
            <div class="testi-meta">⭐ Google Review</div>
          </div>
        </div>
      </div>

      <div class="testi-card reveal">
        <div class="testi-stars">★★★★★</div>
        <p class="testi-text">Men ahsn les auto école tbarkallah.</p>
        <div class="testi-author">
          <div class="testi-avatar">M</div>
          <div>
            <div class="testi-name">Mery Moro</div>
            <div class="testi-meta">⭐ Google Review</div>
          </div>
        </div>
      </div>
      <div class="testi-card reveal">
        <div class="testi-stars">★★★★★</div>
        <p class="testi-text">شكراً جزيلاً 👋 على حسن التعامل والاحترافية في التعليم. لقد لمست الصبر والاهتمام في شرح كل التفاصيل، مما جعل تجربة التعلم سهلة وممتعة. أتمنى لكم دوام النجاح والتألق.</p>
        <div class="testi-author">
          <div class="testi-avatar">R</div>
          <div>
            <div class="testi-name">rida elhasnaouy</div>
            <div class="testi-meta">⭐ Google Review</div>
          </div>
        </div>
      </div>

      <div class="testi-card reveal">
        <div class="testi-stars">★★★★★</div>
        <p class="testi-text">مدرسة ممتازة من جميع النواحي، تركز على جميع الجوانب. شرح ممتاز وتوصيل سلس للمعلومة فيما يخص الشق النظري، أما الشق التطبيقي فشكر خاص للأستاذ أيوب على التعامل وسعة الصدر وتحبيب المتعلمين في السياقة بطريقة احترافية.</p>
        <div class="testi-author">
          <div class="testi-avatar">H</div>
          <div>
            <div class="testi-name">HASNA</div>
            <div class="testi-meta">⭐ Google Review</div>
          </div>
        </div>
      </div>

      <div class="testi-card reveal">
        <div class="testi-stars">★★★★★</div>
        <p class="testi-text">سيارة تعليم الدير أحسن مدرسة تعليم السياقة في بني ملال من جميع النواحي: تعليم، سياقة، وتعامل. أحسن أستاذة كريمة وأحسن أستاذ أيوب. مسيرة موفقة.</p>
        <div class="testi-author">
          <div class="testi-avatar">H</div>
          <div>
            <div class="testi-name">Hanan</div>
            <div class="testi-meta">⭐ Google Review</div>
          </div>
        </div>
      </div>

      <div class="testi-card reveal">
        <div class="testi-stars">★★★★★</div>
        <p class="testi-text">مؤسسة ممتازة. شكر خاص للسيدة كريمة الإدريسي المكلفة بالتعليم النظري بطريقة جد مفهومة ومتمكنة، مما يسهل على جميع الفئات العمرية التعلم السلس والنجاح بامتياز. وكذلك للسيد أيوب العرساوي المكلف بالتعليم التطبيقي، الذي يعلم بطريقة جد محترفة تمكن من التعلم في مدة محدودة.</p>
        <div class="testi-author">
          <div class="testi-avatar">I</div>
          <div>
            <div class="testi-name">Imane</div>
            <div class="testi-meta">⭐ Google Review</div>
          </div>
        </div>
      </div>

      <div class="testi-card reveal">
        <div class="testi-stars">★★★★★</div>
        <p class="testi-text">Auto-École ADIR est la meilleure pour obtenir son permis de conduire. Merci Ayoub et Karima, grâce à eux, nous avons pu l'obtenir.</p>
        <div class="testi-author">
          <div class="testi-avatar">M</div>
          <div>
            <div class="testi-name">Mohameed</div>
            <div class="testi-meta">⭐ Google Review</div>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

<!-- PERMIS OBTENUS -->
<section class="permis-section" id="permis-obtenus">
  <div class="container" style="position:relative;z-index:1">
    <div class="reveal" style="text-align:center">
      <div class="section-tag" data-fr="🏆 Nos Réussites" data-ar="🏆 نجاحاتنا">🏆 Nos Réussites</div>
      <h2 class="section-title" data-fr="Permis Obtenus <span>Chez ADIR</span>" data-ar="رخص <span>تم الحصول عليها</span>">Permis Obtenus <span>Chez ADIR</span></h2>
      <p class="permis-intro"
         data-fr="Notre fierté, c'est votre réussite ! Découvrez quelques-uns des permis de conduire obtenus par nos élèves grâce à un encadrement professionnel, des formateurs expérimentés et un accompagnement personnalisé. Rejoignez les centaines de candidats qui ont fait confiance à Auto-École ADIR pour décrocher leur permis du premier coup."
         data-ar="فخرنا هو نجاحكم! اكتشفوا بعض رخص السياقة التي حصل عليها طلابنا بفضل تأطير احترافي، مكونين ذوي خبرة، ومرافقة شخصية. انضموا إلى مئات المرشحين الذين وثقوا بمدرسة ADIR للحصول على رخصتهم من أول محاولة.">
        Notre fierté, c'est votre réussite ! Découvrez quelques-uns des permis obtenus par nos élèves.
      </p>
    </div>

    <div class="permis-stats reveal">
      <div class="permis-stat"><div class="permis-stat-num">98%</div><div class="permis-stat-lbl" data-fr="Taux de réussite" data-ar="نسبة النجاح">Taux de réussite</div></div>
      <div class="permis-stat"><div class="permis-stat-num">500+</div><div class="permis-stat-lbl" data-fr="Permis délivrés" data-ar="رخصة مُسلَّمة">Permis délivrés</div></div>
      <div class="permis-stat"><div class="permis-stat-num">9+</div><div class="permis-stat-lbl" data-fr="Ans d'expertise" data-ar="سنوات من الخبرة">Ans d'expertise</div></div>
      <div class="permis-stat"><div class="permis-stat-num">5⭐</div><div class="permis-stat-lbl" data-fr="Note Google" data-ar="تقييم جوجل">Note Google</div></div>
    </div>

    <div class="permis-grid">
      <div class="permis-card reveal">
        <div class="permis-card-badge">✓ RÉUSSI</div>
        <img src="img/img-3.jpeg" alt="Permis de conduire obtenu - Auto-École ADIR" loading="lazy">
        <div class="permis-card-overlay"><span data-fr="Voir en grand →" data-ar="عرض ←">Voir en grand →</span></div>
      </div>
      <div class="permis-card reveal">
        <div class="permis-card-badge">✓ RÉUSSI</div>
        <img src="img/img-4.jpeg" alt="Permis de conduire obtenu - Auto-École ADIR" loading="lazy">
        <div class="permis-card-overlay"><span data-fr="Voir en grand →" data-ar="عرض ←">Voir en grand →</span></div>
      </div>
      <div class="permis-card reveal">
        <div class="permis-card-badge">✓ RÉUSSI</div>
        <img src="img/img-5.jpeg" alt="Permis de conduire obtenu - Auto-École ADIR" loading="lazy">
        <div class="permis-card-overlay"><span data-fr="Voir en grand →" data-ar="عرض ←">Voir en grand →</span></div>
      </div>
      <div class="permis-card reveal">
        <div class="permis-card-badge">✓ RÉUSSI</div>
        <img src="img/img-6.jpeg" alt="Permis de conduire obtenu - Auto-École ADIR" loading="lazy">
        <div class="permis-card-overlay"><span data-fr="Voir en grand →" data-ar="عرض ←">Voir en grand →</span></div>
      </div>
      <div class="permis-card reveal">
        <div class="permis-card-badge">✓ RÉUSSI</div>
        <img src="img/img-7.jpeg" alt="Permis de conduire obtenu - Auto-École ADIR" loading="lazy">
        <div class="permis-card-overlay"><span data-fr="Voir en grand →" data-ar="عرض ←">Voir en grand →</span></div>
      </div>
      <div class="permis-card reveal">
        <div class="permis-card-badge">✓ RÉUSSI</div>
        <img src="img/img-8.jpeg" alt="Permis de conduire obtenu - Auto-École ADIR" loading="lazy">
        <div class="permis-card-overlay"><span data-fr="Voir en grand →" data-ar="عرض ←">Voir en grand →</span></div>
      </div>
      <div class="permis-card reveal">
        <div class="permis-card-badge">✓ RÉUSSI</div>
        <img src="img/img-9.jpeg" alt="Permis de conduire obtenu - Auto-École ADIR" loading="lazy">
        <div class="permis-card-overlay"><span data-fr="Voir en grand →" data-ar="عرض ←">Voir en grand →</span></div>
      </div>
      <div class="permis-card reveal">
        <div class="permis-card-badge">✓ RÉUSSI</div>
        <img src="img/img-10.jpeg" alt="Permis de conduire obtenu - Auto-École ADIR" loading="lazy">
        <div class="permis-card-overlay"><span data-fr="Voir en grand →" data-ar="عرض ←">Voir en grand →</span></div>
      </div>
    </div>

    <div class="permis-cta reveal">
      <a href="#contact" class="btn" data-fr="🚗 Devenez le prochain réussi !" data-ar="🚗 كن أنت الناجح القادم!">🚗 Devenez le prochain réussi !</a>
    </div>
  </div>
</section>

<div class="permis-lightbox" id="permisLightbox" onclick="closePermisLightbox()">
  <button class="permis-lightbox-close" onclick="event.stopPropagation();closePermisLightbox()">✕</button>
  <img id="permisLightboxImg" src="" alt="">
</div>
<script src="main.js"></script>



<!-- HORAIRES -->
<section id="horaires" style="background: var(--gray-light); padding: 80px 5%;">
  <div class="container">
    <div class="reveal" style="text-align:center; margin-bottom: 2.5rem;">
      <div class="section-tag" data-fr="Nos Horaires" data-ar="ساعات العمل">Nos Horaires</div>
      <h2 class="section-title" data-fr="Quand Nous <span>Retrouver ?</span>" data-ar="متى <span>تزورنا؟</span>">Quand Nous <span>Retrouver ?</span></h2>
    </div>
    <div class="reveal" style="max-width: 700px; margin: 0 auto;">
      <div style="background: var(--white); border-radius: var(--radius); padding: 2.5rem 2rem; box-shadow: var(--shadow); border: 1px solid rgba(27,42,107,0.08);">
        <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1.5rem; padding-bottom: 1.5rem; border-bottom: 2px solid var(--yellow);">
          <div style="width: 50px; height: 50px; background: linear-gradient(135deg, var(--navy), var(--navy-deep)); border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">🕐</div>
          <div>
            <h3 style="font-family: 'Playfair Display', serif; font-size: 1.3rem; font-weight: 900; color: var(--text);" data-fr="Heures d'Ouverture" data-ar="ساعات العمل">Heures d'Ouverture</h3>
            <p style="font-size: 0.85rem; color: var(--gray);" data-fr="Venez nous rencontrer aux horaires suivants" data-ar="تفضلوا بزيارتنا في الأوقات التالية">Venez nous rencontrer aux horaires suivants</p>
          </div>
        </div>
        <div style="display: flex; flex-direction: column; gap: 1.2rem;">
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 1rem 1.2rem; background: var(--gray-light); border-radius: 12px;">
            <div style="display: flex; align-items: center; gap: 10px; font-weight: 700; color: var(--text);">
              <span style="color: var(--navy);">📅</span>
              <span data-fr="Lundi à Vendredi" data-ar="الاثنين إلى الجمعة">Lundi à Vendredi</span>
            </div>
            <div style="font-weight: 800; color: var(--navy); font-size: 1.05rem;" data-fr="8h30 – 12h30 | 15h00 – 18h30" data-ar="8:30 – 12:30 | 15:00 – 18:30">8h30 – 12h30 | 15h00 – 18h30</div>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 1rem 1.2rem; background: var(--gray-light); border-radius: 12px;">
            <div style="display: flex; align-items: center; gap: 10px; font-weight: 700; color: var(--text);">
              <span style="color: var(--red);">📅</span>
              <span data-fr="Samedi et Dimanche" data-ar="السبت والأحد">Samedi et Dimanche</span>
            </div>
            <div style="font-weight: 800; color: var(--red); font-size: 1.05rem;" data-fr="Fermé" data-ar="مغلق">Fermé</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- FAQ -->
<section style="background:white">
  <div class="container">
    <div class="reveal" style="text-align:center">
      <div class="section-tag" data-fr="Questions Fréquentes" data-ar="أسئلة شائعة">Questions Fréquentes</div>
      <h2 class="section-title" data-fr="Vos Questions, <span>Nos Réponses</span>" data-ar="أسئلتكم، <span>إجاباتنا</span>">Vos Questions, <span>Nos Réponses</span></h2>
    </div>
    <div class="faq-list">
      <div class="faq-item">
        <div class="faq-q" onclick="toggleFaq(this)">
          <span data-fr="Combien de temps dure la formation pour le permis B ?" data-ar="كم تستغرق مدة التكوين للحصول على رخصة B؟">Combien de temps dure la formation pour le permis B ?</span>
          <span class="faq-arrow">▼</span>
        </div>
        <div class="faq-a" data-fr="La durée varie entre 1 et 4 mois selon votre disponibilité et progression." data-ar="تتفاوت المدة بين 1 و4 أشهر حسب توفركم وتقدمكم.">La durée varie entre 1 et 4 mois selon votre disponibilité et progression.</div>
      </div>
      <div class="faq-item">
        <div class="faq-q" onclick="toggleFaq(this)">
          <span data-fr="Quels documents sont nécessaires ?" data-ar="ما الوثائق اللازمة؟">Quels documents sont nécessaires ?</span>
          <span class="faq-arrow">▼</span>
        </div>
        <div class="faq-a" data-fr="CIN, photos d'identité récentes et certificat médical." data-ar="بطاقة التعريف الوطنية، صور شخصية، وشهادة طبية.">CIN, photos d'identité récentes et certificat médical.</div>
      </div>
      <div class="faq-item">
        <div class="faq-q" onclick="toggleFaq(this)">
          <span data-fr="Proposez-vous des horaires flexibles ?" data-ar="هل تقدمون مواعيد مرنة؟">Proposez-vous des horaires flexibles ?</span>
          <span class="faq-arrow">▼</span>
        </div>
        <div class="faq-a" data-fr="Oui, créneaux matin, après-midi et soir." data-ar="نعم، مواعيد صباحية، ظهرية ومسائية.">Oui, créneaux matin, après-midi et soir.</div>
      </div>
      <div class="faq-item">
        <div class="faq-q" onclick="toggleFaq(this)">
          <span data-fr="Que se passe-t-il en cas d'échec ?" data-ar="ماذا يحدث في حالة الرسوب؟">Que se passe-t-il en cas d'échec ?</span>
          <span class="faq-arrow">▼</span>
        </div>
        <div class="faq-a" data-fr="Nous vous accompagnons jusqu'à la réussite." data-ar="نرافقكم حتى النجاح.">Nous vous accompagnons jusqu'à la réussite.</div>
      </div>
      <div class="faq-item">
        <div class="faq-q" onclick="toggleFaq(this)">
          <span data-fr="Quel est l'âge minimum ?" data-ar="ما هو الحد الأدنى للسن؟">Quel est l'âge minimum ?</span>
          <span class="faq-arrow">▼</span>
        </div>
        <div class="faq-a" data-fr="17 ans pour commencer, 18 ans pour passer l'examen B." data-ar="17 سنة للبدء، 18 سنة لاجتياز امتحان B.">17 ans pour commencer, 18 ans pour passer l'examen B.</div>
      </div>
    </div>
  </div>
</section>

<!-- CONTACT -->
<section class="contact" id="contact">
  <div class="container">
    <div class="contact-grid">
      <div class="contact-info">
        <div class="section-tag" style="background:rgba(245,184,0,0.18); color:var(--yellow)" data-fr="Contactez-Nous" data-ar="اتصل بنا">Contactez-Nous</div>
        <h2 class="section-title" style="color:white" data-fr="Prêt à <span style='color:var(--yellow)'>Démarrer ?</span>" data-ar="مستعد <span style='color:var(--yellow)'>للانطلاق؟</span>">Prêt à <span style="color:var(--yellow)">Démarrer ?</span></h2>
        <p style="color:rgba(255,255,255,0.7); margin-bottom:2rem; line-height:1.7" data-fr="Contactez-nous dès aujourd'hui pour commencer votre formation." data-ar="اتصلوا بنا اليوم لبدء تكوينكم.">Contactez-nous dès aujourd'hui pour commencer votre formation.</p>
        <div class="contact-detail"><span class="cd-icon">📞</span><div><a href="tel:0668505991">06 68 50 59 91</a></div></div>
        <div class="contact-detail"><span class="cd-icon">📞</span><div><a href="tel:0617681635">06 17 68 16 35</a></div></div>
        <div class="contact-detail"><span class="cd-icon">✉️</span><div><a href="mailto:autoecole.larssaoui@hotmail.com">autoecole.larssaoui@hotmail.com</a></div></div>
        <div class="contact-detail"><span class="cd-icon">📍</span><div data-fr="Beni Mellal, Maroc" data-ar="بني ملال، المغرب">Beni Mellal, Maroc</div></div>
        <div class="social-icons-footer">
          <!-- Facebook -->
          <a href="https://www.facebook.com/profile.php?id=100065103176625" target="_blank" rel="noopener noreferrer" class="social-icon-link" title="Facebook ADIR">
            <svg viewBox="0 0 60 60" width="60" height="60" xmlns="http://www.w3.org/2000/svg">
              <circle cx="30" cy="30" r="30" fill="#1877F2"/>
              <path fill="white" d="M33.8 31.5H30.6v12.5H25V31.5h-2.3v-5.4H25v-3.5c0-1.9.9-4.9 4.9-4.9h3.6v5.2h-2.6c-.4 0-1 .2-1 1v2.2h3.8l-.9 5.4z"/>
            </svg>
          </a>

          <!-- Instagram -->
          <a href="https://www.instagram.com/permis_adir" target="_blank" rel="noopener noreferrer" class="social-icon-link" title="Instagram ADIR">
            <svg viewBox="0 0 60 60" width="60" height="60" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="igGradC" cx="30%" cy="107%" r="150%">
                  <stop offset="0%" stop-color="#fdf497"/>
                  <stop offset="5%" stop-color="#fdf497"/>
                  <stop offset="45%" stop-color="#fd5949"/>
                  <stop offset="60%" stop-color="#d6249f"/>
                  <stop offset="90%" stop-color="#285AEB"/>
                </radialGradient>
              </defs>
              <rect width="60" height="60" rx="14" fill="url(#igGradC)"/>
              <rect x="7.5" y="7.5" width="45" height="45" rx="10.5" fill="none" stroke="white" stroke-width="3.5"/>
              <circle cx="30" cy="30" r="11" fill="none" stroke="white" stroke-width="3.5"/>
              <circle cx="41" cy="19" r="2.5" fill="white"/>
            </svg>
          </a>

          <!-- TikTok -->
          <a href="https://www.tiktok.com/@gropeautoecolelarssaoui" target="_blank" rel="noopener noreferrer" class="social-icon-link" title="TikTok ADIR">
            <svg viewBox="0 0 60 60" width="60" height="60" xmlns="http://www.w3.org/2000/svg">
              <rect width="60" height="60" rx="14" fill="#000000"/>
              <path fill="#ffffff" d="M38.6 22.8c-1.8 0-3.4-.7-4.6-1.9v13.4c0 5.4-4.4 9.8-9.8 9.8s-9.8-4.4-9.8-9.8 4.4-9.8 9.8-9.8c.7 0 1.3.1 1.9.2v4.7c-.6-.2-1.2-.3-1.9-.3-2.8 0-5.1 2.3-5.1 5.1s2.3 5.1 5.1 5.1 5.1-2.3 5.1-5.1V16.8h4.3c.4 1.6 1.4 3 2.8 3.8v2.2z"/>
            </svg>
          </a>

          <!-- WhatsApp -->
          <a href="https://wa.me/212668505991?text=Bonjour, je souhaite des informations sur les formations." target="_blank" rel="noopener noreferrer" class="social-icon-link" title="WhatsApp ADIR">
            <svg viewBox="0 0 60 60" width="60" height="60" xmlns="http://www.w3.org/2000/svg">
              <circle cx="30" cy="30" r="30" fill="#25D366"/>
              <g transform="translate(8,8) scale(1.833)">
                <path fill="white" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </g>
            </svg>
          </a>

          <!-- Google Maps -->
          <a href="https://maps.app.goo.gl/iAQpZG8id95pNMR28" target="_blank" rel="noopener noreferrer" class="social-icon-link" title="Google Maps ADIR">
            <svg viewBox="0 0 60 60" width="60" height="60" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="mapBgC" cx="50%" cy="0%" r="100%">
                  <stop offset="0%" stop-color="#f8f9fa"/>
                  <stop offset="100%" stop-color="#e8eaed"/>
                </radialGradient>
              </defs>
              <rect width="60" height="60" rx="14" fill="url(#mapBgC)"/>
              <!-- Pin shadow -->
              <ellipse cx="30" cy="52" rx="7" ry="3" fill="rgba(0,0,0,0.15)"/>
              <!-- Pin body red -->
              <path d="M30 7C21.7 7 15 13.7 15 22c0 13.2 15 31 15 31s15-17.8 15-31C45 13.7 38.3 7 30 7z" fill="#EA4335"/>
              <!-- White inner circle -->
              <circle cx="30" cy="22" r="10" fill="white"/>
              <!-- Google-colored quadrants inside circle -->
              <path d="M30 12 L30 22 L40 22 A10 10 0 0 0 30 12z" fill="#4285F4"/>
              <path d="M40 22 L30 22 L30 32 A10 10 0 0 0 40 22z" fill="#34A853"/>
              <path d="M30 32 L30 22 L20 22 A10 10 0 0 0 30 32z" fill="#FBBC05"/>
              <path d="M20 22 L30 22 L30 12 A10 10 0 0 0 20 22z" fill="#EA4335"/>
              <!-- Center dot -->
              <circle cx="30" cy="22" r="3.5" fill="white"/>
            </svg>
          </a>
        </div>
        <div style="margin-top:2rem; display:flex; gap:1rem; flex-wrap:wrap">
          <a href="https://wa.me/212668505991?text=Bonjour, je souhaite des informations." target="_blank" class="btn-wa">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
            WhatsApp
          </a>
          <a href="tel:0668505991" class="btn-primary">📞 <span data-fr="Appeler" data-ar="اتصل">Appeler</span></a>
        </div>
      </div>
      <div>
        <div class="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3397.0!2d-6.35!3d32.34!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzLCsDIwJzI0LjAiTiA2wrAyMScwMC4wIlc!5e0!3m2!1sfr!2sma!4v1234567890!5m2!1sfr!2sma"
            loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
        <a href="https://maps.app.goo.gl/iAQpZG8id95pNMR28" target="_blank" class="itinerary-btn">
          🗺️ <span data-fr="Obtenir l'Itinéraire" data-ar="الحصول على الاتجاهات">Obtenir l'Itinéraire</span>
        </a>
      </div>
    </div>
  </div>
</section>

<!-- FOOTER -->
<footer>
  <div class="footer-logo">Auto-École <span>ADIR</span></div>
  <p class="footer-sub" data-fr="Auto-École ADIR – مجموعة مدارس العرساوي لتعليم السياقة" data-ar="مجموعة مدارس العرساوي لتعليم السياقة – Auto-École ADIR">Auto-École ADIR – مجموعة مدارس العرساوي لتعليم السياقة</p>
  <div class="social-icons-footer">
    <!-- Facebook -->
    <a href="https://www.facebook.com/profile.php?id=100065103176625" target="_blank" rel="noopener noreferrer" class="social-icon-link" title="Facebook ADIR">
      <svg viewBox="0 0 60 60" width="60" height="60" xmlns="http://www.w3.org/2000/svg">
        <circle cx="30" cy="30" r="30" fill="#1877F2"/>
        <path fill="white" d="M33.8 31.5H30.6v12.5H25V31.5h-2.3v-5.4H25v-3.5c0-1.9.9-4.9 4.9-4.9h3.6v5.2h-2.6c-.4 0-1 .2-1 1v2.2h3.8l-.9 5.4z"/>
      </svg>
    </a>

    <!-- Instagram -->
    <a href="https://www.instagram.com/permis_adir" target="_blank" rel="noopener noreferrer" class="social-icon-link" title="Instagram ADIR">
      <svg viewBox="0 0 60 60" width="60" height="60" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="igGradF" cx="30%" cy="107%" r="150%">
            <stop offset="0%" stop-color="#fdf497"/>
            <stop offset="5%" stop-color="#fdf497"/>
            <stop offset="45%" stop-color="#fd5949"/>
            <stop offset="60%" stop-color="#d6249f"/>
            <stop offset="90%" stop-color="#285AEB"/>
          </radialGradient>
        </defs>
        <rect width="60" height="60" rx="14" fill="url(#igGradF)"/>
        <rect x="7.5" y="7.5" width="45" height="45" rx="10.5" fill="none" stroke="white" stroke-width="3.5"/>
        <circle cx="30" cy="30" r="11" fill="none" stroke="white" stroke-width="3.5"/>
        <circle cx="41" cy="19" r="2.5" fill="white"/>
      </svg>
    </a>

    <!-- TikTok -->
    <a href="https://www.tiktok.com/@gropeautoecolelarssaoui" target="_blank" rel="noopener noreferrer" class="social-icon-link" title="TikTok ADIR">
      <svg viewBox="0 0 60 60" width="60" height="60" xmlns="http://www.w3.org/2000/svg">
              <rect width="60" height="60" rx="14" fill="#000000"/>
              <path fill="#ffffff" d="M38.6 22.8c-1.8 0-3.4-.7-4.6-1.9v13.4c0 5.4-4.4 9.8-9.8 9.8s-9.8-4.4-9.8-9.8 4.4-9.8 9.8-9.8c.7 0 1.3.1 1.9.2v4.7c-.6-.2-1.2-.3-1.9-.3-2.8 0-5.1 2.3-5.1 5.1s2.3 5.1 5.1 5.1 5.1-2.3 5.1-5.1V16.8h4.3c.4 1.6 1.4 3 2.8 3.8v2.2z"/>
      </svg>
    </a>


    <!-- WhatsApp -->
    <a href="https://wa.me/212668505991?text=Bonjour, je souhaite des informations sur les formations." target="_blank" rel="noopener noreferrer" class="social-icon-link" title="WhatsApp ADIR">
      <svg viewBox="0 0 60 60" width="60" height="60" xmlns="http://www.w3.org/2000/svg">
        <circle cx="30" cy="30" r="30" fill="#25D366"/>
        <g transform="translate(8,8) scale(1.833)">
          <path fill="white" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </g>
      </svg>
    </a>

    <!-- Google Maps -->
    <a href="https://maps.app.goo.gl/iAQpZG8id95pNMR28" target="_blank" rel="noopener noreferrer" class="social-icon-link" title="Google Maps ADIR">
      <svg viewBox="0 0 60 60" width="60" height="60" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="mapBgF" cx="50%" cy="0%" r="100%">
            <stop offset="0%" stop-color="#f8f9fa"/>
            <stop offset="100%" stop-color="#e8eaed"/>
          </radialGradient>
        </defs>
        <rect width="60" height="60" rx="14" fill="url(#mapBgF)"/>
        <ellipse cx="30" cy="52" rx="7" ry="3" fill="rgba(0,0,0,0.15)"/>
        <path d="M30 7C21.7 7 15 13.7 15 22c0 13.2 15 31 15 31s15-17.8 15-31C45 13.7 38.3 7 30 7z" fill="#EA4335"/>
        <circle cx="30" cy="22" r="10" fill="white"/>
        <path d="M30 12 L30 22 L40 22 A10 10 0 0 0 30 12z" fill="#4285F4"/>
        <path d="M40 22 L30 22 L30 32 A10 10 0 0 0 40 22z" fill="#34A853"/>
        <path d="M30 32 L30 22 L20 22 A10 10 0 0 0 30 32z" fill="#FBBC05"/>
        <path d="M20 22 L30 22 L30 12 A10 10 0 0 0 20 22z" fill="#EA4335"/>
        <circle cx="30" cy="22" r="3.5" fill="white"/>
      </svg>
    </a>
  </div>
  <div class="footer-copy" data-fr="© 2025 Auto-École ADIR – Tous droits réservés" data-ar="© 2025 Auto-École ADIR – جميع الحقوق محفوظة">© 2025 Auto-École ADIR – Tous droits réservés</div>
</footer>

<!-- FLOATING WHATSAPP – Icône officielle -->
<a href="https://wa.me/212668505991?text=Bonjour, je souhaite des informations sur les formations." target="_blank" class="float-wa" title="WhatsApp" aria-label="WhatsApp">
  <svg viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
</a>

<script src="main.js"></script>
</body>
</html>
