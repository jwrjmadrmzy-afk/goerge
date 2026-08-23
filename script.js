// script.js (صفحة البداية - index.html)

// متغير لحفظ العادة المختارة
let selectedHabit = "";

// 1. دالة فتح وإغلاق قائمة العادات
function toggleHabitsList() {
    let list = document.getElementById('habits-list');
    list.classList.toggle('hidden');
}
                    
// 2. دالة اختيار العادة من الجدول
function chooseHabit(habitName) {
    selectedHabit = habitName;
    
    // تحديث النص الظاهر للمستخدم
    document.getElementById('selected-habit-text').innerText = habitName;
    
    // تجميل الزرار بعد الاختيار
    let dropdownBtn = document.getElementById('dropdown-btn');
    dropdownBtn.style.borderColor = "#10b981";
    dropdownBtn.style.backgroundColor = "rgba(16, 185, 129, 0.1)";
    
    // إغلاق القائمة تلقائياً
    document.getElementById('habits-list').classList.add('hidden');
    
    console.log("تم اختيار العادة:", selectedHabit);
}

// 3. دالة الحفظ والانتقال للخطوة التالية
function saveAndNext() {
    let feelingValue = document.getElementById('habit-feeling').value;

    // التأكد من اختيار عادة
    if (selectedHabit === "") {
        alert("⚠️ من فضلك اضغط على القائمة واختر العادة التي ترغب في الإقلاع عنها أولاً!");
        return;
    }

    // التأكد من كتابة الشعور
    if (feelingValue.trim() === "") {
        alert("⚠️ من فضلك اكتب شعورك الصادق بعد العادة، لأننا سنحتاجه لدعمك في وقت الطوارئ!");
        return;
    }

    // تجميع البيانات
    let journeyData = {
        habit: selectedHabit,
        feeling: feelingValue,
        startDate: Date.now()
    };

    // حفظ البيانات في ذاكرة المتصفح
    localStorage.setItem('myJourneyData', JSON.stringify(journeyData));

    // رسالة تأكيد للمستخدم
    alert(`👏 رائع يا بطل! تم اختيار: (${journeyData.habit}) بنجاح.\nجاري تجهيز خطة رحلتك...`);

    // الانتقال لصفحة الداشبورد
    window.location.href = "daspor.html"; 
}