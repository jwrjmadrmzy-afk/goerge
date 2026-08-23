// app.js (ملف البرمجة الشامل لصفحة الداشبورد)

// متغير لحفظ عدد الأيام الفعلي
let daysPassed = 0; 

// 1. الدالة اللي بتشتغل أول ما صفحة الداشبورد تفتح
window.onload = function() {
    // تشغيل الحسبة فوراً أول ما الصفحة تفتح
    runLiveCalculation();
    
    // 🔄 الحركة السحرية: إعادة تشغيل الحسابات تلقائياً كل ثانية (1000 ملي ثانية = 1 ثانية)
    setInterval(runLiveCalculation, 1000);

    // إظهار رسالة المتابعة اليومية أول ما يفتح الصفحة
    let modal = document.getElementById('daily-modal');
    if (modal) {
        modal.classList.remove('hidden');
    }
};

// 2. الدائرة الرئيسية المسؤولة عن الحسابات الحية (العداد الحي)
function runLiveCalculation() {
    // بنجيب البيانات اللي حفظناها من صفحة البداية
    let savedData = localStorage.getItem('myJourneyData');
    
    if (savedData) {
        let journey = JSON.parse(savedData);
        
        // ⏱️ حساب الوقت الفعلي
        let startTime = journey.startDate; 
        let currentTime = Date.now();      
        let differenceInTime = currentTime - startTime; 
        
        // تحويل الملي ثانية إلى أيام، ساعات، دقائق، وثواني
        let days = Math.floor(differenceInTime / (1000 * 60 * 60 * 24));
        let hours = Math.floor((differenceInTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        let minutes = Math.floor((differenceInTime % (1000 * 60 * 60)) / (1000 * 60));
        let seconds = Math.floor((differenceInTime % (1000 * 60)) / 1000);

        // 🔄 تحديث الأرقام في الشاشة لايف (عداد التفاصيل)
        let daysDisplay = document.getElementById('days-display');
        if (daysDisplay) {
            daysDisplay.innerText = days;
            document.getElementById('hours-display').innerText = hours;
            document.getElementById('minutes-display').innerText = minutes;
            document.getElementById('seconds-display').innerText = seconds;
        }

        // بنحتفظ برقم الأيام الصافي عشان باقي الوظائف (الأوسمة والفلوس) تشتغل عليه
        daysPassed = days;

        // بنشوف هل العادة هي التدخين؟
        if (journey.habit === "🚭 التدخين") {
            document.querySelector(".calculator-card").style.display = "block";
        } else {
            document.querySelector(".calculator-card").style.display = "none";
        }
    }

    // تشغيل دالة تحديث باقي الشاشة (الأوسمة والهدف والحسابات)
    updateDashboardUI();
}

// 3. دالة حساب الفلوس والسجائر الموفرة
function calculateSavings() {
    let priceElement = document.getElementById('pack-price');
    let packsElement = document.getElementById('packs-per-day');
    
    if (priceElement && packsElement) {
        let price = priceElement.value || 0;
        let packs = packsElement.value || 1;
        
        // 💰 حساب الفلوس
        let totalMoney = price * packs * daysPassed;
        document.getElementById('total-money').innerHTML = `${totalMoney} <span>جنيه</span>`;
        document.getElementById('money-saved-header').innerText = `${totalMoney} جنيه`;

        // 🚭 حساب السجائر (بافتراض العلبة فيها 20 سيجارة)
        let totalCigarettes = packs * 20 * daysPassed; 
        let cigElement = document.getElementById('cigarettes-saved');
        if (cigElement) {
            cigElement.innerText = totalCigarettes;
        }
    }
}

// 4. دالة تحديث الشاشة الرئيسية (الدائرة المركزية، الأوسمة، والهدف القادم)
function updateDashboardUI() {
    // تحديث رقم الأيام في الدائرة المركزية
    let currentDaysElement = document.getElementById('current-days');
    if (currentDaysElement) {
        currentDaysElement.innerText = daysPassed;
    }

    // 🎯 حسبة الهدف القادم ديناميكياً
    let nextGoalText = "7 أيام";
    if (daysPassed >= 7 && daysPassed < 21) {
        nextGoalText = "21 يوم";
    } else if (daysPassed >= 21 && daysPassed < 50) {
        nextGoalText = "50 يوم";
    } else if (daysPassed >= 50 && daysPassed < 100) {
        nextGoalText = "100 يوم";
    } else if (daysPassed >= 100) {
        nextGoalText = "🏆 تم تحقيق جميع الأهداف!";
    }

    // تحديث نص الهدف في الصفحة
    let goalElement = document.getElementById('next-goal');
    if (goalElement) { 
        goalElement.innerText = nextGoalText; 
    }

    // فتح الأوسمة تلقائياً بناءً على الأيام
    if (daysPassed >= 7) unlockBadge('badge-7');
    if (daysPassed >= 21) unlockBadge('badge-21');
    if (daysPassed >= 50) unlockBadge('badge-50');
    if (daysPassed >= 100) unlockBadge('badge-100');

    // تشغيل دالة الفلوس عشان تتحدث مع الأيام
    calculateSavings();
}

// 5. دالة فتح الأوسمة (تغيير الأيقونة من قفل لعلامة صح)
function unlockBadge(badgeId) {
    let badgeItem = document.getElementById(badgeId);
    if (badgeItem) {
        let icon = badgeItem.querySelector('.badge-icon');
        if (icon) {
            icon.classList.remove('locked');
            icon.classList.add('unlocked');
            icon.innerText = '✔️'; 
        }
    }
}

// ---------------------------------------------------
// 6. دوال النافذة المنبثقة (المتابعة اليومية - Modal)
// ---------------------------------------------------

// لو داس "تمام ما شربتش"
function dailySuccess() {
    document.getElementById('modal-buttons').classList.add('hidden');
    let msgBox = document.getElementById('modal-message');
    msgBox.innerText = "أحسنت يا بطل! كمل طريقك، إحنا فخورين بيك. 💪";
    msgBox.classList.remove('hidden');
    document.getElementById('close-modal-btn').classList.remove('hidden');
}

// لو داس "لا، ضعفت"
function showFailReason() {
    document.getElementById('modal-buttons').classList.add('hidden');
    document.getElementById('fail-section').classList.remove('hidden');
}

// لو كتب سبب الضعف وداس "إرسال"
function submitFail() {
    document.getElementById('fail-section').classList.add('hidden');
    let msgBox = document.getElementById('modal-message');
    
    // استدعاء الشعور المحفوظ من الصفحة الأولى
    let savedData = localStorage.getItem('myJourneyData');
    let feeling = "الندم والضيق";
    if (savedData) { 
        feeling = JSON.parse(savedData).feeling; 
    }

    msgBox.innerText = `البطل الحقيقي هو من يقوم بعد السقوط. افتكر إنك كنت بتحس بـ (${feeling}). متخليش اللحظة دي تكسرك، وابدأ من جديد!`;
    msgBox.classList.remove('hidden');
    document.getElementById('close-modal-btn').classList.remove('hidden');
}

// قفل النافذة
function closeModal() {
    document.getElementById('daily-modal').classList.add('hidden');
}