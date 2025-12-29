class App {
    constructor() {
        this.canvas = document.getElementById('rain-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.drops = [];
        this.currentLang = 'en';

        // Sounds
        this.sndBgMusic = document.getElementById('snd-bg-music');
        this.sndNature = document.getElementById('snd-nature');
        this.sndTick = document.getElementById('snd-tick');

        // Radio
        this.radioContainer = document.getElementById('radio-player');

        this.init();
    }

    init() {
        this.currentLang = 'en';
        this.setupRain();
        this.initQA();
        this.startNatureAmbiance();
        this.initRadio();
        this.setupCatSlider();
        this.setupScrollCircle();
        this.initSliderObservers();
        this.setupCategoryObserver();
        this.initScrollReveal();
        this.setupProtection();
        this.setupReadingMode(); // Reactivate cinematic zoom
        this.updateUI();
        window.addEventListener('resize', () => this.resizeCanvas());
        window.rizon = this;
    }

    /* ========== SCRIPT PROTECTION ========== */
    setupProtection() {
        document.addEventListener('contextmenu', e => e.preventDefault());
        document.addEventListener('keydown', e => {
            if (e.keyCode === 123 ||
                (e.ctrlKey && e.shiftKey && (e.keyCode === 73 || e.keyCode === 74 || e.keyCode === 67)) ||
                (e.ctrlKey && e.keyCode === 85)) {
                e.preventDefault();
            }
        });

        // DevTools detection loop
        setInterval(() => {
            const start = performance.now();
            debugger;
            if (performance.now() - start > 100) {
                document.body.innerHTML = "<div style='color:white;text-align:center;margin-top:20%;font-family:sans-serif;'><h3>Access Denied / DevTools Detected</h3><p>Please close DevTools to view this profile.</p></div>";
            }
        }, 1000);
    }

    /* ========== LANGUAGE SYSTEM ========== */
    toggleLanguage() {
        this.currentLang = this.currentLang === 'en' ? 'ar' : 'en';
        this.updateUI();
        if (this.sndTick) { this.sndTick.currentTime = 0; this.sndTick.play(); }
    }

    updateUI() {
        const langData = this.translations[this.currentLang];
        document.body.className = this.currentLang === 'ar' ? 'lang-ar' : '';
        document.getElementById('lang-label').innerText = this.currentLang.toUpperCase();

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (langData[key]) el.innerText = langData[key];
        });

        this.initQA();
    }

    translations = {
        en: {
            status: "Creative Soul",
            poetry_h2: '"In the silence of the night and the roar of rain.. seeds of beauty grow."',
            poetry_p: "We don't just build interfaces; we build bridges of imagination between reality and perfection.",
            workspace_title: "Rizon's Workspace",
            bio_text: "I am a rational man in my perspective, I weigh things before I speak, and I believe that silence is sometimes more eloquent than words. I am secretive by nature, I do not excessively show what's inside me, not out of affected mystery, but out of respect for myself and my limits. I live life with awareness, knowing that the present is all we truly own. I keep a calculated distance, granting trust carefully, for I know true closeness isn't in numbers, but in sincerity. I may seem mysterious to some, simple to others, but my truth is constant: a man who prefers inner clarity over external noise. I loathe lies and reject chaos, for balance is the mark of maturity. I am silent in my presence, deep in my thoughts, walking my path with steadfastness, without needing to prove myself to anyone. What I do expresses me more than what I say.",
            cats_title: "Serenity of Creatures",
            cats_p1: "I have loved cats since birth, not for one reason, but for everything they are. I am attracted by their calmness, their spontaneous actions, and their beauty that combines simplicity and charm. I feel their existence creates an unexplained peace.",
            cats_p2: "I find cats closer to me in character; they are gentle, respectful in their own way, beautiful without pretension, and calm without affectation.",
            cats_p3: "Sitting with cats gives me a sense of comfort and honesty, a feeling purer than some human relationships; they do not manipulate emotions or exhaust the heart, but grant a silent and simple love.",
            music: "Music", time: "Time", hobbies: "Hobbies", food: "Food", social: "Relations", love: "Love",
            reading_hint: "Cinematic View • Click to exit",
            media_title: "GALLERY & TUNES"
        },
        ar: {
            status: "روح إبداعية",
            poetry_h2: '"بين سكونِ الليلِ وهديرِ المطر.. تنبُتُ بذورُ الجمال."',
            poetry_p: "نحنُ لا نصنعُ مجردَ واجهات، بل نبني جسوراً من الخيالِ بين الواقعِ والكمال.",
            workspace_title: "مساحة عمل ريزون",
            bio_text: "أنا رجلٌ عقلانيٌّ في نظرتي، أزِنُ الأمورَ قبل أن أنطقَ، وأؤمنُ بأن الصمتَ أحياناً أبلغُ من الكلام. كتوم بطبعي، لا أُفرط في إظهار ما بداخلي، ليس غموضاً متكلّفاً، بل احتراماً لذاتي ولحدودي. أعيشُ اللحظة بكل وعي، دون اندفاع، مدركاً أن الحاضر هو المساحة الوحيدة التي نملكها حقاً. أُحافظ على مسافةٍ محسوبة في علاقتي بالناس، وأمنحُ الثقةَ بحذر، لأنني أُدركُ أن القرب الحقيقي لا يكون بالكثرة، بل بالصدق. قد أبدو غامضاً للبعض، وبسيطاً للآخرين، لكن حقيقتي ثابتة: رجلٌ يفضّل الوضوح الداخلي على الضجيج الخارجي. أكره الكذب مهما كان شكله، وأرفض الفوضى والتسرّع، لأنني أؤمن أن الاتزان هو علامة النضج. لا أُجامل على حساب قناعاتي، ولا أُساوم على ما أراه صواباً. الكرامة عندي ليست شعاراً، بل مبدأ لا يقبل التفاوض. هادئٌ في حضوري، عميقٌ في تفكيري، أمضي في طريقي بثبات، دون حاجة لإثبات نفسي لأحد. ما أفعله يعبّر عني أكثر مما أقول، وهذه طريقتي في الوجود.",
            cats_title: "سكينة الكائنات",
            cats_p1: "أحبّ القطط منذ ولادتي، لا لسببٍ واحد، بل لكلّ ما هي عليه. يلفتني هدوؤها وتصرفاتها العفوية وشكلها الذي يجمع بين البساطة والجمال. أشعر أن وجودها في أي مكان يخلق طمأنينة لا تُفسَّر بالكلام.",
            cats_p2: "أجد القطط أقرب إليّ في الطبع؛ فهي لطيفة محترمة بطريقتها جميلة دون تكلّف وهادئة دون تصنّع.",
            cats_p3: "الجلوس مع القطط يمنحني شعورًا بالراحة والصدق، شعورًا أنقى من بعض العلاقات البشرية؛ فهي لا تلاعب المشاعر ولا تُرهق القلب، بل تمنح حبًّا صامتًا وبسيطًا.",
            music: "الموسيقى", time: "الوقت", hobbies: "الهوايات", food: "الأكل", social: "العلاقات", love: "الحب",
            reading_hint: "نمط المشاهدة السينمائي • اضغط للإغلاق",
            media_title: "المعرض والموسيقى"
        }
    };

    initQA() {
        const display = document.getElementById('qa-display');
        const btns = document.querySelectorAll('.qa-option-btn');

        const qaData = {
            en: {
                vision: [["Domain", "Cybersecurity"], ["Small Goal", "Muscle Building"], ["Big Goal", "Cyber Expert"], ["Engine", "Computer"], ["Pace", "Step by Step"], ["Challenge", "Equality"]],
                music: [["Taste", "Deep Beta"], ["Favs", "Travis, Weeknd"], ["Vibe", "Sad & Old"], ["Timing", "Design & Focus"]],
                time: [["Style", "Casual"], ["Best Time", "Dawn/Morning"], ["Priority", "Study"], ["Status", "Pressure"]],
                hobbies: [["Main", "Drawing"], ["Style", "Solo & Quiet"], ["Peace", "Sleep"], ["Activity", "Gym"]],
                food: [["Fav", "Mahajeb"], ["Style", "Restaurant"], ["Spicy", "Yes"], ["Comfort", "Rice & Coke"]],
                social: [["Type", "Rational & Secretive"], ["Trust", "Slow & Silent"], ["Friends", "Calculated distance"]],
                love: [["View", "No compromise"], ["Value", "Dignity & Loyalty"], ["Expression", "Steadfastness"]]
            },
            ar: {
                vision: [["المجال", "الأمن السيبراني"], ["هدف قريب", "بناء جسم قوي"], ["هدف بعيد", "خبير سيبراني"], ["المحرك", "الحاسوب"], ["الوتيرة", "خطوة بخطوة"], ["التحدي", "قدر الله"]],
                music: [["الميل", "موسيقى هادئة"], ["المفضلين", "ترافيس، ذا ويكند"], ["الحالة", "قديم وحزين"], ["التوقيت", "وقت التصميم"]],
                time: [["الأسلوب", "عفوي ومخطط"], ["أفضل وقت", "الفجر"], ["الأولوية", "الدراسة"], ["الحالة", "مسؤولية مستمرة"]],
                hobbies: [["الأساسية", "الرسم"], ["النمط", "فردي هادئ"], ["الصفاء", "النوم"], ["النشاط", "الرياضة"]],
                food: [["المفضل", "محاجب"], ["النمط", "مطاعم"], ["الحار", "نعم"], ["وجبة راحة", "أرز ودجاج"]],
                social: [["الشخصية", "عقلاني وكتوم"], ["الثقة", "بطيئة وصادقة"], ["العلاقات", "مسافة محسوبة"]],
                love: [["نظرة", "لا تفاوض"], ["القيمة", "الكرامة والوفاء"], ["التعبير", "ثبات ووضوح"]]
            }
        };

        const render = (cat) => {
            const list = qaData[this.currentLang][cat];
            display.style.opacity = 0;
            setTimeout(() => {
                let html = `<div class="qa-grid">`;
                list.forEach(item => {
                    html += `<div class="qa-item">
                        <span class="qa-label">${item[0]}</span>
                        <span class="qa-value">${item[1]}</span>
                    </div>`;
                });
                html += `</div>`;
                display.innerHTML = html;
                display.style.opacity = 1;

                btns.forEach(b => {
                    const key = b.dataset.category;
                    b.innerText = this.translations[this.currentLang][key] || key;
                });
            }, 200);
        };

        btns.forEach(btn => {
            const newBtn = btn.cloneNode(true);
            btn.parentNode.replaceChild(newBtn, btn);
            newBtn.addEventListener('click', () => {
                document.querySelectorAll('.qa-option-btn').forEach(b => b.classList.remove('active'));
                newBtn.classList.add('active');
                render(newBtn.dataset.category);
                if (this.sndTick) { this.sndTick.currentTime = 0; this.sndTick.play(); }
            });
        });

        const currentActive = document.querySelector('.qa-option-btn.active');
        if (currentActive) render(currentActive.dataset.category);
    }

    /* ========== CINEMATIC READING MODE ========== */
    setupReadingMode() {
        const overlay = document.getElementById('reading-mode');
        const target = document.getElementById('reading-target');
        const progress = document.getElementById('reading-progress');

        const open = (text) => {
            target.innerText = text;
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';

            // Auto-scroll logic
            let scrollPos = 0;
            const container = target.parentElement;
            const duration = text.length * 50;
            const startTime = performance.now();

            const autoScroll = (timestamp) => {
                if (!overlay.classList.contains('active')) return;
                const elapsed = timestamp - startTime;
                const percent = Math.min(elapsed / duration, 1);
                progress.style.width = `${percent * 100}%`;

                const scrollMax = target.scrollHeight - container.clientHeight;
                container.scrollTop = scrollMax * percent;

                if (percent < 1) requestAnimationFrame(autoScroll);
                else setTimeout(() => overlay.classList.remove('active'), 2000);
            };
            requestAnimationFrame(autoScroll);
        };

        // Attach to clickable texts
        document.querySelectorAll('.bio-poetry, .cat-bio-text').forEach(el => {
            el.addEventListener('click', () => open(el.innerText));
        });

        overlay.addEventListener('click', () => {
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    /* ========== THEME SYSTEM ========== */
    toggleThemeMenu() {
        const menu = document.getElementById('theme-menu');
        menu.classList.toggle('active');
    }

    setTheme(theme) {
        document.body.classList.remove('theme-rain', 'theme-sun', 'theme-hellokitty', 'theme-white');
        if (theme !== 'rain') {
            document.body.classList.add(`theme-${theme}`);
        }
        document.getElementById('theme-menu').classList.remove('active');
        if (this.sndTick) { this.sndTick.currentTime = 0; this.sndTick.play(); }
    }

    /* ========== RADIO & AMBIANCE ========== */
    initRadio() {
        const ytPlayer = document.getElementById('yt-player');
        const trigger = () => {
            if (!this.radioContainer.classList.contains('playing')) {
                this.radioContainer.classList.add('playing');
                this.radioContainer.querySelector('.radio-hint').innerText = "Playing Now";
                // Standard YouTube Iframe API requires more setup, but changing SRC is a quick hack
                if (ytPlayer && !ytPlayer.src.includes('autoplay=1')) ytPlayer.src += "&autoplay=1";
            }
        };

        this.radioContainer.addEventListener('click', () => {
            const hint = this.radioContainer.querySelector('.radio-hint');
            const isPlaying = this.radioContainer.classList.contains('playing');

            if (!isPlaying) {
                if (ytPlayer) ytPlayer.src = ytPlayer.src.replace("&autoplay=0", "").replace("&autoplay=1", "") + "&autoplay=1";
                this.radioContainer.classList.add('playing');
                hint.innerText = "Playing Now";
            } else {
                if (ytPlayer) ytPlayer.src = ytPlayer.src.replace("&autoplay=1", "") + "&autoplay=0";
                this.radioContainer.classList.remove('playing');
                hint.innerText = "Radio Silence";
            }
        });

        // Autoplay on first interaction (due to browser policy)
        document.addEventListener('click', trigger, { once: true });
    }

    startNatureAmbiance() {
        this.sndNature.volume = 0;
        const playNature = () => {
            this.sndNature.play().then(() => {
                let vol = 0;
                const targetVol = 0.08; // Decreased rain volume as requested
                const fadeIn = setInterval(() => {
                    if (vol < targetVol) { vol += 0.01; this.sndNature.volume = vol; }
                    else clearInterval(fadeIn);
                }, 200);
            }).catch(() => { });
        };
        playNature();
        document.addEventListener('mousedown', playNature, { once: true });
    }

    /* ========== SLIDERS & OBSERVERS ========== */
    setupCatSlider() {
        const slider = document.getElementById('cat-slider');
        const prev = document.getElementById('slider-prev');
        const next = document.getElementById('slider-next');
        const move = (dir) => {
            const step = 175; // 160px width + 15px gap
            slider.scrollBy({ left: dir * step, behavior: 'smooth' });
            if (this.sndTick) { this.sndTick.currentTime = 0; this.sndTick.play(); }
        };
        if (prev) prev.onclick = () => move(-1);
        if (next) next.onclick = () => move(1);
    }

    slideArtist(id, dir) {
        const slider = document.getElementById(`slider-${id}`);
        if (slider) {
            const step = 175;
            slider.scrollBy({ left: dir * step, behavior: 'smooth' });
            if (this.sndTick) { this.sndTick.currentTime = 0; this.sndTick.play(); }
        }
    }

    initSliderObservers() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                } else {
                    entry.target.classList.remove('active');
                }
            });
        }, {
            threshold: 0.6, // Adjusted for new layout padding
            root: null
        });
        // Observe all slide items, assuming they have a common class like 'slide-item' or specific classes like 'cat-slide', 'artist-slide'
        // For this change, we'll assume a general 'slide-item' class or extend the existing '.cat-slide' to cover all.
        // If music slides have a different class, e.g., '.artist-slide', it should be added here: '.cat-slide, .artist-slide'
        document.querySelectorAll('.cat-slide, .artist-slide').forEach(slide => observer.observe(slide));
    }

    initScrollReveal() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) entry.target.classList.add('active');
            });
        }, { threshold: 0.1 });
        document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
    }

    /* ========== SECTION OBSERVER (SCROLLSPY) ========== */
    setupCategoryObserver() {
        const sections = document.querySelectorAll('[id^="section-"]');
        const navLinks = document.querySelectorAll('.mobile-bottom-nav a, .nav-dot');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');

                    // Update Active States
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        }
                    });

                    // Option: Subtle Accent Shift (Optional but cool)
                    // if(id === 'section-cats') document.documentElement.style.setProperty('--steam-blue', '#ffb6c1');
                    // else document.documentElement.style.setProperty('--steam-blue', '#67c1f5');
                }
            });
        }, { threshold: 0.5 });

        sections.forEach(section => observer.observe(section));
    }

    /* ========== SCROLL CIRCLE ========== */
    setupScrollCircle() {
        const circle = document.getElementById('scroll-rope');
        if (!circle) return;
        window.addEventListener('scroll', () => {
            const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
            circle.style.height = `${Math.max(12, scrollPercent * 2.5)}px`;
            circle.style.opacity = scrollPercent > 2 ? '1' : '0.8';
        });
        circle.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ========== RAIN ENGINE ========== */
    setupRain() {
        this.resizeCanvas();
        const dropCount = window.innerWidth < 768 ? 60 : 150; // Reduce drops on mobile for zero lag
        for (let i = 0; i < dropCount; i++) {
            this.drops.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                len: Math.random() * 20 + 10,
                speed: Math.random() * 5 + 4,
                opacity: Math.random() * 0.15 + 0.05
            });
        }
        this.animateRain();
    }
    resizeCanvas() { this.canvas.width = window.innerWidth; this.canvas.height = window.innerHeight; }
    animateRain() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.drops.forEach(d => {
            this.ctx.strokeStyle = `rgba(100, 200, 255, ${d.opacity})`;
            this.ctx.beginPath(); this.ctx.moveTo(d.x, d.y); this.ctx.lineTo(d.x, d.y + d.len); this.ctx.stroke();
            d.y += d.speed;
            if (d.y > this.canvas.height) { d.y = -d.len; d.x = Math.random() * this.canvas.width; }
        });
        requestAnimationFrame(() => this.animateRain());
    }
}

const rizon = new App();
