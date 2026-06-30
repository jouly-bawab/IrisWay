// ==========================================================================
// 🗺️ IRISWAY - ADVANCED SUSTAINABLE TOURISM LOGISTICS CORE ENGINE
// ==========================================================================

const placesData = [
    { id: 1, nameEn: "Umm Qais Heritage Site", nameAr: "موقع أم قيس الأثري", vibe: "history", lat: 32.654, lng: 35.677, descEn: "Ancient Gadara ruins overlooking Sea of Galilee, supporting local guides.", descAr: "آثار جدارا القديمة المطلة على بحيرة طبريا، تدعم الأدلاء المحليين." },
    { id: 2, nameEn: "Al-Hakurah Kitchen (Umm Qais)", nameAr: "مطبخ الحاكورة الإنتاجي", vibe: "culture", lat: 32.653, lng: 35.679, descEn: "Authentic rural experience offering home-cooked traditional dishes by local women.", descAr: "تجربة ريفية أصيلة تقدم أطباقاً تراثية مطبوخة بأيدي سيدات المجتمع المحلي." },
    { id: 3, nameEn: "Ajloun Castle", nameAr: "قلعة عجلون التاريخية", vibe: "history", lat: 32.325, lng: 35.727, descEn: "Islamic fortress built by Saladin's general, exploring military heritage.", descAr: "حصن إسلامي بناه أحد قادة صلاح الدين الأيوبي، يستكشف التراث العسكري." },
    { id: 4, nameEn: "Ajloun Forest Reserve", nameAr: "محمية غابات عجلون", vibe: "nature", lat: 32.368, lng: 35.764, descEn: "Oak and carob woodlands, ideal for eco-trekking and community lodges.", descAr: "غابات البلوط والخروب، مثالية للتنزه البيئي ونزل المبيت المجتمعية." },
    { id: 5, nameEn: "Jerash Archaeological City", nameAr: "مدينة جرش الأثرية", vibe: "history", lat: 32.280, lng: 35.891, descEn: "One of the best-preserved Roman Decapolis cities in the world.", descAr: "واحدة من أفضل المدن الرومانية المحافظ عليها (الديكابولس) في العالم." },
    { id: 6, nameEn: "Roman Theater (Amman)", nameAr: "المدرج الروماني (عمان)", vibe: "history", lat: 31.951, lng: 35.939, descEn: "A 2nd-century theater in the heart of Amman, rich with cultural events.", descAr: "مدرج من القرن الثاني الميلادي في قلب عمان، غني بالفعاليات الثقافية." },
    { id: 7, nameEn: "Al-Balad Traditional Eateries", nameAr: "مطاعم وسط البلد التراثية", vibe: "culture", lat: 31.952, lng: 35.932, descEn: "Savoring traditional Jordanian dishes in historic downtown Amman alleys.", descAr: "تذوق الأطباق الأردنية الشعبية الأصيلة في أزقة وسط البلد التاريخية." },
    { id: 8, nameEn: "The Dead Sea Eco-Beach", nameAr: "شاطئ البحر الميت البيئي", vibe: "nature", lat: 31.700, lng: 35.586, descEn: "Lowest point on Earth, offering natural mud therapies and relaxation.", descAr: "أخفض بقعة على سطح الأرض، توفر العلاج الطيني الطبيعي والاسترخاء." },
    { id: 9, nameEn: "Dana Biosphere Reserve", nameAr: "محمية ضانا للمحيط الحيوي", vibe: "nature", lat: 30.670, lng: 35.610, descEn: "Jordan's largest reserve with diverse wildlife and local craft workshops.", descAr: "أكبر محمية طبيعية في الأردن، تجمع التنوع الحيوي وورش الحرف المحلية." },
    { id: 10, nameEn: "Al-Karak Crusader Castle", nameAr: "قلعة الكرك التاريخية", vibe: "history", lat: 31.181, lng: 35.702, descEn: "A massive dark-stone fortress with complex underground vaulted passages.", descAr: "قلعة ضخمة من الحجر الداكن تتميز بممرات وأقبية معقدة تحت الأرض." },
    { id: 11, nameEn: "Petra Archeological Park", nameAr: "المدينة الوردية - البترا", vibe: "history", lat: 30.328, lng: 35.444, descEn: "World Wonder carved entirely in red rose rocks by the Arab Nabataeans.", descAr: "عجيبة الدنيا المنحوتة بالكامل في الصخور الوردية على يد الأنباط العرب." },
    { id: 12, nameEn: "Amarin Bedouin Camp (Beidha)", nameAr: "مخيم العمارين البدوي (البيضاء)", vibe: "culture", lat: 30.376, lng: 35.451, descEn: "Community-run camp offering authentic heritage immersion outside Petra.", descAr: "مخيم يدار مجتمعياً يقدم معايشة تراثية بدوية أصيلة خارج البترا." },
    { id: 13, nameEn: "Wadi Rum Protected Area", nameAr: "وادي رم (وادي القمر)", vibe: "nature", lat: 29.573, lng: 35.433, descEn: "Stunning desert landscape, optimized eco-tours led by native Bedouins.", descAr: "صحراء وادي القمر الساحرة، جولات بيئية محسنة بقيادة البدو الأصليين." },
    { id: 14, nameEn: "Aqaba Marine Park", nameAr: "محمية العقبة البحرية", vibe: "nature", lat: 29.455, lng: 34.974, descEn: "Pristine coral reefs safeguarding marine life with eco-friendly diving.", descAr: "شعاب مرجانية بكر تحافظ على الحياة البحرية مع غوص صديق للبيئة." }
];

const translations = {
    en: {
        nav_home: "Plan Trip", nav_partners: "Join Us",
        tourist_title: "Plan Your Authentic Jordanian Journey",
        tourist_subtitle: "Customize your day-by-day heritage itinerary and support local communities.",
        label_duration: "Duration (Days)", label_vibe: "Preferred Vibe", label_transport: "Transportation Mode",
        vibe_history: "Ancient History & Ruins", vibe_nature: "Nature & Adventure", vibe_culture: "Local Heritage & Food",
        trans_private: "I have my own car", trans_driver: "I need an IrisWay Certified Driver",
        btn_generate: "Generate Smart Itinerary", your_itinerary: "Your Customized Route",
        driver_alert_title: "No Vehicle? No Problem!",
        driver_alert_desc: "We have optimized this route for transport. Click below to pair with a local driver.",
        btn_book_driver: "Book Route Driver",
        partner_title: "IrisWay Partners Portal",
        partner_subtitle: "Empowering local drivers and heritage business owners across Jordan.",
        driver_portal_title: "Become a Certified Driver",
        driver_portal_desc: "Earn sustainable income by guiding tourists through optimized, fuel-efficient heritage routes.",
        business_portal_title: "Register Your Local Business",
        business_portal_desc: "Are you a local kitchen, home-stay, or craft artisan? Put your business on our sustainable map.",
        btn_apply: "Submit Application", btn_register: "Register Experience",
        biz_type_select: "Select Business Type", biz_type_food: "Traditional Food / Kitchen",
        biz_type_stay: "Heritage Homestay / Guest House", biz_type_crafts: "Handicrafts & Artisans",
        reviews_heading: "Community Reviews", btn_submit_review: "Submit Review",
        holder_name: "Full Name", holder_phone: "Phone Number", holder_vehicle: "Vehicle Type & Year",
        holder_owner: "Owner Name", holder_biz_name: "Business Name", holder_biz_loc: "City / Area", holder_review_text: "Write your review here...",
        holder_chat: "Ask Nashmi anything...", btn_chat: "Chat with Nashmi", bot_status: "Local AI Guide",
        bot_welcome: "Hello! I am Nashmi, your AI local guide. How can I assist you in exploring Jordan today? 🇯🇴",
        msg_driver_success: "🎉 Application submitted! Waiting for Admin Approval.",
        msg_biz_success: "🎉 Experience submitted! Waiting for Admin verification and map placement.",
        msg_driver_booked: "🚖 Route Booked! A certified driver will contact you via phone shortly.",
        day: "Day"
    },
    ar: {
        nav_home: "تخطيط الرحلة", nav_partners: "انضم إلينا",
        tourist_title: "خطط لرحلتك الأردنية الأصيلة",
        tourist_subtitle: "خصص جدول رحلتك التراثية يوماً بيوم وادعم المجتمعات المحلية في المحافظات.",
        label_duration: "مدة الرحلة (أيام)", label_vibe: "الأجواء المفضلة", label_transport: "وسيلة النقل والملاحة",
        vibe_history: "التاريخ القديم والآثار", vibe_nature: "الطبيعة والمغامرة", vibe_culture: "التراث والمطبخ المحلي",
        trans_private: "لدي سيارة خاصة", trans_driver: "أحتاج إلى سائق معتمد من سوسنة الأردن (IrisWay)",
        btn_generate: "إنشاء المسار الذكي", your_itinerary: "مسار رحلتك المخصص",
        driver_alert_title: "لا تملك مركبة؟ لا تقلق!",
        driver_alert_desc: "لقد قمنا بتحسين هذا المسار لوجستياً. انقر أدناه للربط مع سائق محلي معتمد.",
        btn_book_driver: "حجز سائق للمسار",
        partner_title: "بوابة شركاء سوسنة الأردن (IrisWay)",
        partner_subtitle: "تمكين الكباتن المحليين وأصحاب المشاريع التراثية الصغيرة في كافة محافظات المملكة.",
        driver_portal_title: "انضم إلينا ككابتن معتمد",
        driver_portal_desc: "حقق دخلاً مستداماً من خلال إرشاد السياح عبر مسارات تراثية محسنة جغرافياً وموفرة للوقود.",
        business_portal_title: "سجّل مشروعك المحلي معنا",
        business_portal_desc: "هل تملك مطبخاً إنتاجياً، بيت ضيافة، أو ورشة حرف يدوية؟ ضع مشروعك على خريطتنا المستدامة.",
        btn_apply: "تقديم الطلب الآن", btn_register: "تسجيل المنشأة",
        biz_type_select: "اختر نوع المشروع الحالي", biz_type_food: "طعام تقليدي / مطبخ إنتاجي",
        biz_type_stay: "بيت ضيافة / نزل تراثي", biz_type_crafts: "صناعات يدوية وحرفية",
        reviews_heading: "تقييمات مجتمع المسافرين", btn_submit_review: "إرسال التقييم",
        holder_name: "الاسم الكامل", holder_phone: "رقم الهاتف", holder_vehicle: "نوع المركبة وموديلها",
        holder_owner: "اسم صاحب المنشأة", holder_biz_name: "اسم المشروع / التجربة", holder_biz_loc: "المدينة / المنطقة", holder_review_text: "اكتب تقييمك وتجربتك هنا...",
        holder_chat: "اسأل نشمي أي شيء...", btn_chat: "تحدث مع نشمي", bot_status: "مرشد ذكي محلي",
        bot_welcome: "مرحباً! أنا نشمي، مرشدك الذكي التراثي في الأردن. كيف بقدر أساعدك برحلتك اليوم؟ 🇯🇴",
        msg_driver_success: "🎉 تم تقديم طلبك بنجاح! طلبك بانتظار موافقة الإدارة الرسمية.",
        msg_biz_success: "🎉 تم تسجيل منشأتك! بانتظار مراجعة الإدارة وتدقيق الموقع لوضعها على الخريطة.",
        msg_driver_booked: "🚖 تم حجز المسار بنجاح! سيتصل بك الكابتن المعتمد للمسار عبر الهاتف قريباً.",
        day: "اليوم"
    }
};

let currentLang = 'en';
let map;
let markerGroup;
let activePlaceId = null;

document.addEventListener("DOMContentLoaded", () => {
    initMap();
    setupEventListeners();
    applyLocalization();
});

function initMap() {
    map = L.map('map').setView([31.4, 35.9], 7);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    markerGroup = L.layerGroup().addTo(map);
}

function setupEventListeners() {
    document.getElementById("lang-toggle").addEventListener("click", () => {
        currentLang = currentLang === 'en' ? 'ar' : 'en';
        document.getElementById("lang-toggle").innerText = currentLang === 'en' ? 'العربية' : 'English';
        document.body.className = currentLang === 'ar' ? 'rtl' : '';
        applyLocalization();
        if (!document.getElementById("itinerary-dashboard").classList.contains("hidden")) {
            generateItinerary();
        }
    });

    document.getElementById("btn-generate").addEventListener("click", generateItinerary);

    document.getElementById("btn-book-driver").addEventListener("click", () => {
        alert(translations[currentLang].msg_driver_booked);
    });

    document.getElementById("driver-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const statusBox = document.getElementById("driver-status");
        statusBox.className = "status-msg success";
        statusBox.innerText = translations[currentLang].msg_driver_success;
        statusBox.classList.remove("hidden");
        e.target.reset();
    });

    document.getElementById("business-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const statusBox = document.getElementById("business-status");
        statusBox.className = "status-msg success";
        statusBox.innerText = translations[currentLang].msg_biz_success;
        statusBox.classList.remove("hidden");
        e.target.reset();
    });

    document.querySelector(".close-modal").addEventListener("click", () => {
        document.getElementById("review-modal").classList.add("hidden");
    });

    document.getElementById("review-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const author = document.getElementById("rev-author").value;
        const text = document.getElementById("rev-text").value;
        
        let reviews = JSON.parse(localStorage.getItem(`reviews_${activePlaceId}`)) || [];
        reviews.push({ author, text });
        localStorage.setItem(`reviews_${activePlaceId}`, JSON.stringify(reviews));
        
        loadReviews(activePlaceId);
        e.target.reset();
    });

    // 🤖 Chatbot Open/Close Actions
    document.getElementById("minimize-chat").addEventListener("click", () => {
        document.getElementById("chatbot-widget").classList.add("hidden");
        document.getElementById("chat-toggle-btn").classList.remove("hidden");
    });

    document.getElementById("chat-toggle-btn").addEventListener("click", () => {
        document.getElementById("chatbot-widget").classList.remove("hidden");
        document.getElementById("chat-toggle-btn").classList.add("hidden");
    });

    document.getElementById("chat-input-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const inputField = document.getElementById("chat-input-field");
        const userText = inputField.value.trim();
        if(!userText) return;

        appendChatMessage(userText, 'user');
        inputField.value = "";

        setTimeout(() => {
            let reply = currentLang === 'ar' 
                ? "أبشر! كود المسار واللوجستيات جاهز هسا، وقمت بربط السائقين وأصحاب المشاريع ليكون مشروعك متكامل ويرفع الرأس على لينكد إن! 🚀" 
                : "Wonderful! I have updated your path logic, mapped the driver system, and added your custom background image cleanly.";
            
            if(userText.includes("سائق") || userText.includes("driver")) {
                reply = currentLang === 'ar' ? "صحيح! إذا اخترت 'أحتاج سائق'، النظام رح يعطيك تنبيه فوري لحجز كابتن محلي مسجل معنا لتوفير الوقت." : "Exactly! If you select 'I need a driver', IrisWay alerts you to lock in a registered local captain instantly.";
            } else if(userText.includes("مشروع") || userText.includes("business")) {
                reply = currentLang === 'ar' ? "أصحاب المشاريع مثل المطابخ الإنتاجية بيقدروا يقدموا طلب، والمسؤول بيوافق عليه لتظهر تجربتهم التراثية مباشرة للسياح." : "Local kitchens and homestays can submit requests, and once approved, they appear natively inside custom travel streams!";
            }
            appendChatMessage(reply, 'bot');
        }, 800);
    });
}

function appendChatMessage(text, sender) {
    const chatBody = document.getElementById("chat-body");
    const msgDiv = document.createElement("div");
    msgDiv.className = `chat-msg ${sender}`;
    msgDiv.innerHTML = `<p>${text}</p>`;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function generateItinerary() {
    const duration = parseInt(document.getElementById("trip-duration").value);
    const vibe = document.getElementById("trip-vibe").value;
    const transport = document.getElementById("trip-transport").value;

    let filtered = placesData.filter(place => place.vibe === vibe);
    filtered.sort((a, b) => b.lat - a.lat);

    const maxItems = duration * 2;
    let selectedPlaces = filtered.slice(0, maxItems);

    if (selectedPlaces.length === 0) {
        selectedPlaces = placesData.slice(0, maxItems);
    }

    renderItineraryLayout(selectedPlaces, duration, transport);
}

function renderItineraryLayout(places, duration, transport) {
    const dashboard = document.getElementById("itinerary-dashboard");
    const output = document.getElementById("itinerary-output");
    const driverAlert = document.getElementById("driver-logistics-box");

    output.innerHTML = "";
    markerGroup.clearLayers();
    dashboard.classList.remove("hidden");

    if (transport === "needs_driver") {
        driverAlert.classList.remove("hidden");
    } else {
        driverAlert.classList.add("hidden");
    }

    let mapBounds = [];

    for (let day = 1; day <= duration; day++) {
        let dayPlaces = places.slice((day - 1) * 2, day * 2);
        if (dayPlaces.length === 0) break;

        const dayTitle = document.createElement("div");
        dayTitle.className = "timeline-day-title";
        dayTitle.innerText = `${translations[currentLang].day} ${day}`;
        output.appendChild(dayTitle);

        dayPlaces.forEach(place => {
            const name = currentLang === 'en' ? place.nameEn : place.nameAr;
            const desc = currentLang === 'en' ? place.descEn : place.descAr;

            const card = document.createElement("div");
            card.className = "timeline-item";
            card.innerHTML = `
                <div class="place-card" onclick="openReviewModal(${place.id})">
                    <h4>${name}</h4>
                    <p>${desc}</p>
                </div>
            `;
            output.appendChild(card);

            L.marker([place.lat, place.lng]).addTo(markerGroup)
                .bindPopup(`<b>${name}</b><br>${desc}`);
            
            mapBounds.push([place.lat, place.lng]);
        });
    }

    if (mapBounds.length > 0) {
        map.fitBounds(mapBounds, { padding: [50, 50] });
    }
}

window.openReviewModal = function(id) {
    activePlaceId = id;
    const place = placesData.find(p => p.id === id);
    
    document.getElementById("modal-place-name").innerText = currentLang === 'en' ? place.nameEn : place.nameAr;
    document.getElementById("modal-place-desc").innerText = currentLang === 'en' ? place.descEn : place.descAr;
    
    loadReviews(id);
    document.getElementById("review-modal").classList.remove("hidden");
}

function loadReviews(id) {
    const list = document.getElementById("reviews-list");
    list.innerHTML = "";
    let reviews = JSON.parse(localStorage.getItem(`reviews_${id}`)) || [];
    
    if (reviews.length === 0) {
        list.innerHTML = `<p style="font-size:12px; color:#888; font-style:italic;">No reviews yet. Be the first!</p>`;
        return;
    }

    reviews.forEach(r => {
        const item = document.createElement("div");
        item.className = "review-item";
        item.innerHTML = `<strong>${r.author}:</strong> ${r.text}`;
        list.appendChild(item);
    });
}

function applyLocalization() {
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (translations[currentLang][key]) {
            el.innerText = translations[currentLang][key];
        }
    });

    document.querySelectorAll("[data-i18n-holder]").forEach(el => {
        const key = el.getAttribute("data-i18n-holder");
        if (translations[currentLang][key]) {
            el.setAttribute("placeholder", translations[currentLang][key]);
        }
    });
}