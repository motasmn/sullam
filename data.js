// ============ ملف البيانات الوحيد — عدّل هون بس ============
// - yt: حط روابط فيديوهات يوتيوب للدرس بين [] مثل ["https://youtu.be/xxxx"]
//   إذا فاضية، التطبيق بيعطيك زر بحث يوتيوب جاهز باسم الدرس والأستاذ.
// - page: رقم صفحة الدرس بالكتاب (يفتح الـPDF عليها).
// - hours: تقدير ساعات الدرس (للخطة).
// تقدمك محفوظ بالمتصفح ومربوط بـ id، فلا تغيّر الـ id بعد ما تبلش.

const BOOKS = "file:///M:/دراسه/";

const CONFIG = {
  // ساعات الدراسة باليوم: قبل وبعد تاريخ التحول
  shiftDate: "2026-12-18", // لحد 18/12 دوام وشغل، بعدها فاضي طول اليوم
  hoursBefore: 3,
  hoursAfter: 9,
  mathFirstUntil: "2027-01-02", // قبل امتحانَي الرياضيات: رياضيات بس، بعدهم كيمياء وأحياء بالمكثف
  reviewDaysBeforeExam: 1, // آخر أيام قبل كل امتحان للمراجعة فقط
};

const SUBJECTS = [
  {
    id: "m1", name: "رياضيات ورقة 1", color: "#f5a524", exam: "2026-12-31",
    priority: 3, teacher: "محمد عذرة", sessionsSeed: 9, startFrom: "m1u1l3",
    book: "كتاب الطالب لمادة الرياضيات للصف الثاني عشر العلمي الفصل الأول.pdf",
    units: [
      { id: "m1u1", name: "الوحدة 1: التفاضل", reviewPage: 70, lessons: [
        { id: "m1u1l2", name: "مشتقتا الضرب والقسمة والمشتقات العليا", page: 26, hours: 3.5, yt: ["https://youtu.be/3Ya7un4IQ2s", "https://youtu.be/UVl2pVOV0D8", "https://youtu.be/b7Hpd9mfbpc", "https://youtu.be/dG4JTUXAVkA", "https://youtu.be/KrQebXxoTiI"] },
        { id: "m1u1l3", name: "قاعدة السلسلة", page: 39, hours: 2.5, yt: ["https://youtu.be/TKbKCt65WhE", "https://youtu.be/YF6BVKrbrQI", "https://youtu.be/ox5h8orZKAk", "https://youtu.be/ejuHOQqb0oY"] },
        { id: "m1u1l1", name: "مشتقة اقترانات خاصة", page: 8, hours: 12, yt: ["https://youtu.be/ndbh7twnMF4", "https://youtu.be/wkbojixhUmw", "https://youtu.be/-zZREzVp3hQ", "https://youtu.be/zdnVGDk92Fs", "https://youtu.be/4Oq7ukkD37A", "https://youtu.be/fGFoKYxNMvY", "https://youtu.be/QtRTzR-7_ZY", "https://youtu.be/sEMwFINT5rg", "https://youtu.be/bO4aFctJSx8", "https://youtu.be/UDfIABFXEIU", "https://youtu.be/l2h0_riiXqw", "https://youtu.be/6MxKOP1vPzY", "https://youtu.be/Cn1HakqmGno", "https://youtu.be/kAHOxl3fBlY", "https://youtu.be/jX-jY8Il60Q", "https://youtu.be/lJ5EEDnWtXQ"] },
        { id: "m1u1l4", name: "الاشتقاق الضمني", page: 56, hours: 22, yt: ["https://youtu.be/LWipQE7HKlQ", "https://youtu.be/yQ70SDtef8Y", "https://youtu.be/K_AxZ8hqrx8", "https://youtu.be/qxfYSsje8kU", "https://youtu.be/Rzzx4T7_eb4", "https://youtu.be/pEFXsqFhk_U", "https://youtu.be/81-Gp8NuYKA", "https://youtu.be/xYx_vNecdCs", "https://youtu.be/NM6j6FF3AIM", "https://youtu.be/ajmfHXbwHUg", "https://youtu.be/Ka70r_A7MuE", "https://youtu.be/ivGDX4jRfJE", "https://youtu.be/EtatVhoZ5h4", "https://youtu.be/REV42S1Oots", "https://youtu.be/S8t5Bjyx4AY", "https://youtu.be/jnZi9ggGWR0", "https://youtu.be/TGRsJEQF5jM", "https://youtu.be/R4iBDNG3l-Y", "https://youtu.be/MnYvYO18LPc"] },
      ]},
      { id: "m1u2", name: "الوحدة 2: تطبيقات التفاضل", reviewPage: 132, lessons: [
        { id: "m1u2l1", name: "المعدلات المرتبطة", page: 74, hours: 12.5, yt: ["https://youtu.be/0DMI4Q6CQ9c", "https://youtu.be/DPpDqOKrASE", "https://youtu.be/-RejbYDC3yQ", "https://youtu.be/xgHgkUWOA8M", "https://youtu.be/AWWlOiYR-wM", "https://youtu.be/lIU4fBx0F5Y", "https://youtu.be/GUFVmldPpRk", "https://youtu.be/WEcY9gzFpHw", "https://youtu.be/O9ckVZxZir8", "https://youtu.be/ardx4YWoE5Y", "https://youtu.be/VIuTvOLvgeQ", "https://youtu.be/f5_FUPBO5pA", "https://youtu.be/C_Zhzw_NNVs", "https://youtu.be/LFwyrtAfhmw", "https://youtu.be/7OxtLUEjPNE"] },
        { id: "m1u2l2", name: "القيم القصوى والتقعر", page: 90, hours: 12.5, yt: ["https://youtu.be/wcT1-bRlDnc", "https://youtu.be/v7jyw5hAvCM", "https://youtu.be/ke74GP-TK9g", "https://youtu.be/4s5S7P8I1Xg", "https://youtu.be/FdcdF1giju8", "https://youtu.be/0nCP_6HHUCs", "https://youtu.be/tbRjN5EzML4", "https://youtu.be/l9ltK5Rz0Do", "https://youtu.be/_QltJptscSY", "https://youtu.be/UuMeHcnk3rE", "https://youtu.be/8EJ1MJ2oo3M", "https://youtu.be/TUWxCiCcdZE", "https://youtu.be/q6Z1rsUXkPM"] },
        { id: "m1u2l3", name: "تطبيقات القيم القصوى", page: 116, hours: 9, yt: ["https://youtu.be/0fD_EjXESC0", "https://youtu.be/KZAh-mrCDi0", "https://youtu.be/6ttTksNTx38", "https://youtu.be/Qom1zqi3FG0", "https://youtu.be/4csOSlZrdyo", "https://youtu.be/fUumd6kHMx4", "https://youtu.be/wFf6T2e5MLI", "https://youtu.be/KgcH_yKjp4w", "https://youtu.be/xVlHtKNg03I", "https://youtu.be/bCrjvcvfXng", "https://youtu.be/Drq2rZ27ltA", "https://youtu.be/5YyHHt1ztIc"] },
      ]},
      { id: "m1u3", name: "الوحدة 3: الأعداد المركبة", reviewPage: 176, lessons: [
        { id: "m1u3l1", name: "الأعداد المركبة", page: 136, hours: 6, yt: ["https://youtu.be/3SDAv1jYCkA", "https://youtu.be/BUyomNPT9JU", "https://youtu.be/mVUpFtplSrA", "https://youtu.be/JILJqJEmzo4", "https://youtu.be/AvnF03RzTmo", "https://youtu.be/k2hTUCJESqM", "https://youtu.be/aF8FGHKVp7M", "https://youtu.be/os09oL-R0xE", "https://youtu.be/YoE9lNc_azA", "https://youtu.be/Q7wmfBxOWAY"] },
        { id: "m1u3l2", name: "العمليات على الأعداد المركبة", page: 151, hours: 8, yt: ["https://youtu.be/rsOPJeHv9iE", "https://youtu.be/xkyb9iAbS18", "https://youtu.be/iV5Kf0cFKxI", "https://youtu.be/j20phT-KDsE", "https://youtu.be/InTaZoB65UA", "https://youtu.be/dr5VNhVZxyY", "https://youtu.be/NbJsaHvIieU", "https://youtu.be/oOgnqCRnMLY", "https://youtu.be/BhxIXknGA74", "https://youtu.be/t8pnEeRYNb4", "https://youtu.be/g4k9-WUHyXE", "https://youtu.be/jfG8dI7DFeM"] },
        { id: "m1u3l3", name: "المحل الهندسي في المستوى المركب", page: 164, hours: 5, yt: ["https://youtu.be/I4AFJknFKoY", "https://youtu.be/DGIObc017CI", "https://youtu.be/sORRNOsxlc0"] },
      ]},
    ],
  },
  {
    id: "m2", name: "رياضيات ورقة 2", color: "#f97316", exam: "2027-01-02",
    priority: 3, teacher: "محمد عذرة",
    book: "كتاب الطالب لمادة الرياضيات للصف الثاني الثانوي العلمي الفصل الثاني.pdf",
    units: [
      { id: "m2u4", name: "الوحدة 4: التكامل", reviewPage: 105, lessons: [
        { id: "m2u4l1", name: "تكامل اقترانات خاصة", page: 8, hours: 12, yt: ["https://youtu.be/X-k35jiX35w", "https://youtu.be/a4RL62tpM30", "https://youtu.be/Bvd8lUrCTPk", "https://youtu.be/oPKTJ0OaStQ", "https://youtu.be/wfwBEJjHXyg", "https://youtu.be/vP9I_mv66SI", "https://youtu.be/It3pqoUm8q8", "https://youtu.be/UIx8OE6yqB4", "https://youtu.be/NGRN3pMpjxA", "https://youtu.be/Q8Tm6Y0XYD8", "https://youtu.be/C6v3BcKj-4Q", "https://youtu.be/6Rc93_mZ16s", "https://youtu.be/bLBLhwCwWvA", "https://youtu.be/IitIQjT1okM", "https://youtu.be/8QJ0AYqul-A", "https://youtu.be/FIJVcJzCXP4", "https://youtu.be/ngQxeEI4oS8", "https://youtu.be/zPOLwiz12F0"] },
        { id: "m2u4l2", name: "التكامل بالتعويض", page: 28, hours: 7.5, yt: ["https://youtu.be/FcgCUFi0-FY", "https://youtu.be/EUvC_n7a6tI", "https://youtu.be/qIIIaLn1t8E", "https://youtu.be/ulfxzQI-uVM", "https://youtu.be/wrcdtNrgBcc", "https://youtu.be/HefL2iagZrY", "https://youtu.be/rh4KFgHI9C0", "https://youtu.be/B21l1cF6W3g", "https://youtu.be/jnPNGZ-xe3g", "https://youtu.be/OFNhZ3XFPjw", "https://youtu.be/_QHQiw8lnHU"] },
        { id: "m2u4l3", name: "التكامل بالكسور الجزئية", page: 47, hours: 2.5, yt: ["https://youtu.be/7u1EHgLWJI0", "https://youtu.be/GGkJxQqj3Jc", "https://youtu.be/gr0wL-INwrM", "https://youtu.be/fzqfdHGD0-c"] },
        { id: "m2u4l4", name: "التكامل بالأجزاء", page: 60, hours: 2.5, yt: ["https://youtu.be/4OxRQJNkDzA", "https://youtu.be/to6Tsu5NXUg", "https://youtu.be/VJCjN4pibBk", "https://youtu.be/R020M21nHAY"] },
        { id: "m2u4l5", name: "المساحات والحجوم", page: 74, hours: 4, yt: ["https://youtu.be/b0LaZ9nNxfI", "https://youtu.be/ktkNZSKfXBo", "https://youtu.be/cWcW1SHKgts", "https://youtu.be/lxsOugT8NXo", "https://youtu.be/EVFw5M9XcYc", "https://youtu.be/MvzWlYZtvPk"] },
        { id: "m2u4l6", name: "المعادلات التفاضلية", page: 91, hours: 2, yt: ["https://youtu.be/XRcXAJJOYC0", "https://youtu.be/xiD70wgKs7s", "https://youtu.be/GCnjFr7yCn4"] },
      ]},
      { id: "m2u5", name: "الوحدة 5: المتجهات", reviewPage: 158, lessons: [
        { id: "m2u5l1", name: "المتجهات في الفضاء", page: 110, hours: 3.5, yt: ["https://youtu.be/xc63DcrZ_bY", "https://youtu.be/Qq_sGmKgBOk", "https://youtu.be/-hIUo9RCfI0", "https://youtu.be/UqhPELFAPwo", "https://youtu.be/ZxpCW-lFu4s"] },
        { id: "m2u5l2", name: "المستقيمات في الفضاء", page: 126, hours: 2.5, yt: ["https://youtu.be/OJ_oRqZuUb8", "https://youtu.be/c-_gMRnou4o", "https://youtu.be/wmnQKMncugM", "https://youtu.be/MD5689NotrE"] },
        { id: "m2u5l3", name: "الضرب القياسي", page: 143, hours: 2.5, yt: ["https://youtu.be/VMUxlMqA5zE", "https://youtu.be/JDmRXSaBIuk", "https://youtu.be/Xb5O_sKgMSM", "https://youtu.be/Kud03GquBa4"] },
      ]},
      { id: "m2u6", name: "الوحدة 6: الإحصاء والاحتمالات", reviewPage: 200, lessons: [
        { id: "m2u6l1", name: "التوزيع الهندسي وتوزيع ذي الحدين", page: 162, hours: 2, yt: ["https://youtu.be/fr5elqSP1mU", "https://youtu.be/Jc9dOysfIwc", "https://youtu.be/QZ1UrGa8gAI"] },
        { id: "m2u6l2", name: "التوزيع الطبيعي", page: 178, hours: 2.5, yt: ["https://youtu.be/ZOQLYENejGs", "https://youtu.be/GH26XUWtR6Y", "https://youtu.be/5TxEifWhh7o", "https://youtu.be/Zk4JwKlmP74"] },
      ]},
    ],
  },
  {
    id: "ch", name: "الكيمياء", color: "#22c55e", exam: "2027-01-12",
    priority: 2, teacher: "حسن الأسمر",
    book: null, // كل وحدة إلها كتابها تحت
    units: [
      { id: "chu1", name: "الوحدة 1: الحموض والقواعد وتطبيقاتها", reviewPage: 70,
        book: "كتاب الطالب لمادة الكيمياء طبعة 2023 الفصل الأول.pdf", lessons: [
        { id: "chu1l1", name: "الحموض والقواعد", page: 10, hours: 3.5, yt: ["https://youtu.be/lUQRlkLUOuE", "https://youtu.be/FBAcir8wM78", "https://youtu.be/n8lH8gadxF4", "https://youtu.be/VT1N1ZSgCVU", "https://youtu.be/ryeCD6oGKFY", "https://youtu.be/Xb26L9V9vfU"] },
        { id: "chu1l2", name: "الرقم الهيدروجيني ومحاليل الحموض والقواعد القوية", page: 22, hours: 3, yt: ["https://youtu.be/_BpbxTB0bhY", "https://youtu.be/LwhTrx8NcDg", "https://youtu.be/FzTPxSwddTI", "https://youtu.be/JADBAxfabHg", "https://youtu.be/6y3JVtUddPc"] },
        { id: "chu1l3", name: "محاليل الحموض والقواعد الضعيفة", page: 41, hours: 4, yt: ["https://youtu.be/LkRf_kYgEok", "https://youtu.be/1osyWJy4QYo", "https://youtu.be/vo1MoBQhMs0", "https://youtu.be/nC8E-r5QHCY", "https://youtu.be/ZGP90X_eOC0", "https://youtu.be/C_klyWGg_Kk", "https://youtu.be/th1F1Cen4zc"] },
        { id: "chu1l4", name: "الأملاح والمحاليل المنظمة", page: 52, hours: 4, yt: ["https://youtu.be/x12eYL6H6hc", "https://youtu.be/xouAEq86gSU", "https://youtu.be/MQ81Z2g7O7s", "https://youtu.be/JI7m-g_oKzE", "https://youtu.be/pGP7e9gU6zg", "https://youtu.be/XLocXyj03Xw", "https://youtu.be/Z3G9JDsIY6Q"] },
      ]},
      { id: "chu2", name: "الوحدة 2: الكيمياء الكهربائية", reviewPage: 132,
        book: "كتاب الطالب لمادة الكيمياء طبعة 2023 الفصل الأول.pdf", lessons: [
        { id: "chu2l1", name: "التأكسد والاختزال", page: 76, hours: 3.5, yt: ["https://youtu.be/BKTEWTQMXVg", "https://youtu.be/U3NIKSnfpME", "https://youtu.be/nBkyOtDlp_I", "https://youtu.be/8wZHsgBDbEg", "https://youtu.be/CIvd0sBO488", "https://youtu.be/dsRl4c3wecM"] },
        { id: "chu2l2", name: "الخلايا الجلفانية", page: 95, hours: 3.5, yt: ["https://youtu.be/vr1OjxxqRv4", "https://youtu.be/Xgc7l9sll1Q", "https://youtu.be/mi9gbswkVCM", "https://youtu.be/2C1zyBFFq1o", "https://youtu.be/5SLZP8iX0ak", "https://youtu.be/_pdSBn_bf70"] },
        { id: "chu2l3", name: "خلايا التحليل الكهربائي", page: 121, hours: 1, yt: ["https://youtu.be/RZAWFn-OXuU"] },
      ]},
      { id: "chu3", name: "الوحدة 3: الكيمياء الحركية", reviewPage: 50,
        book: "كتاب الطالب لمادة الكيمياء الثاني عشر العلمي الفصل الثاني.pdf", lessons: [
        { id: "chu3l1", name: "سرعة التفاعلات الكيميائية", page: 10, hours: 2.5, yt: ["https://youtu.be/vFPBnDaj8VU", "https://youtu.be/hvMhKONS2uM", "https://youtu.be/e65RJ7mLx34", "https://youtu.be/xZQMaPOjleo"] },
        { id: "chu3l2", name: "قوانين سرعة التفاعلات", page: 23, hours: 3.5, yt: ["https://youtu.be/IES2yxHRz0I", "https://youtu.be/utZK8tdj0jQ", "https://youtu.be/e24TqCBLqlw", "https://youtu.be/0kPwkA3YV7w", "https://youtu.be/NAiLfk3s7F4", "https://youtu.be/CKcYEncRD-c"] },
        { id: "chu3l3", name: "نظرية التصادم والعوامل المؤثرة في سرعة التفاعل", page: 34, hours: 3.5, yt: ["https://youtu.be/h7C6RUssyWg", "https://youtu.be/OWAgx13hacw", "https://youtu.be/8DNuDJgBVCY", "https://youtu.be/aqzbWEfEB7k", "https://youtu.be/YShGYL4bjL0", "https://youtu.be/nmZnNpF8NLs"] },
      ]},
      { id: "chu4", name: "الوحدة 4: الكيمياء العضوية", reviewPage: 114,
        book: "كتاب الطالب لمادة الكيمياء الثاني عشر العلمي الفصل الثاني.pdf", lessons: [
        { id: "chu4l1", name: "تفاعلات المركبات العضوية: الإضافة والحذف", page: 56, hours: 5, yt: ["https://youtu.be/M9JvhKGWRVQ", "https://youtu.be/o_Vr81HN2y8", "https://youtu.be/3-DmZGwX9mI", "https://youtu.be/60V3aIzE_uk", "https://youtu.be/gfA90QxMPWw", "https://youtu.be/wQd0J9bjEWY", "https://youtu.be/YzYaF6v_wbM", "https://youtu.be/Av6ER3vXFFc"] },
        { id: "chu4l2", name: "تفاعلات الاستبدال والتأكسد والاختزال", page: 70, hours: 2.5, yt: ["https://youtu.be/HOygMZGjVh0", "https://youtu.be/QSRYfLqDKlk", "https://youtu.be/paUmRsoHRjw", "https://youtu.be/j2e1Y-w3tJw"] },
        { id: "chu4l3", name: "تحضير المركبات العضوية", page: 86, hours: 2, yt: ["https://youtu.be/eKbo7rF3lnc", "https://youtu.be/WmcNohXU_hc", "https://youtu.be/QqGZHUL9GP8"] },
      ]},
    ],
  },
  {
    id: "bio", name: "الأحياء", color: "#38bdf8", exam: "2027-01-16",
    priority: 2, teacher: "عمار عاصي (الوراثة الأخيرة + التنوع: عمار أحمد)",
    book: null,
    units: [
      { id: "biu1", name: "الوحدة 1: كيمياء الحياة", reviewPage: 58,
        book: "كتاب الطالب لمادة العلوم الحياتية الصف الثاني عشر الفصل الأول 2023.pdf", lessons: [
        { id: "biu1l1", name: "المركبات العضوية الحيوية", page: 10, hours: 4.5, yt: ["https://youtu.be/KEOfZYaazFE", "https://youtu.be/a7IXuq79HYI", "https://youtu.be/Asv57-oO7lQ", "https://youtu.be/ZzNhIn3c9HQ", "https://youtu.be/0TAoFzeh5l4", "https://youtu.be/clOKD5-CMYM", "https://youtu.be/-zAtpRnv2bI", "https://youtu.be/ePVQPVpX5D4", "https://youtu.be/6DlpSIOrEbY"] },
        { id: "biu1l2", name: "الإنزيمات وجزيء حفظ الطاقة ATP", page: 30, hours: 1, yt: ["https://youtu.be/pgSDGmhy06o", "https://youtu.be/9VhvrFJ5p5I"] },
        { id: "biu1l3", name: "التفاعلات الكيميائية في الخلية", page: 39, hours: 3.5, yt: ["https://youtu.be/FjQjLMQtLh4", "https://youtu.be/NmdM_WJU4o8", "https://youtu.be/HGHtwrvuu30", "https://youtu.be/gf8fec8LqBk", "https://youtu.be/_pqw9Y_rxA0", "https://youtu.be/vvjNRTDIfUY", "https://youtu.be/cwPP7-XXbPs"] },
      ]},
      { id: "biu2", name: "الوحدة 2: دورة الخلية وتصنيع البروتينات", reviewPage: 98,
        book: "كتاب الطالب لمادة العلوم الحياتية الصف الثاني عشر الفصل الأول 2023.pdf", lessons: [
        { id: "biu2l1", name: "دورة الخلية", page: 66, hours: 1, yt: ["https://youtu.be/g2kCmfAxOuA", "https://youtu.be/7rJKm2iWvA8"] },
        { id: "biu2l2", name: "الانقسام الخلوي وأهميته", page: 73, hours: 1.5, yt: ["https://youtu.be/0NcbnBxAA_M", "https://youtu.be/qo7PqIz1xqA", "https://youtu.be/old-K3rmQdQ"] },
        { id: "biu2l3", name: "تضاعف DNA والتعبير الجيني", page: 84, hours: 2.5, yt: ["https://youtu.be/vcd0jdWvMag", "https://youtu.be/YFOlIslIW5o", "https://youtu.be/EMLYzdcmpz4", "https://youtu.be/VCRJqZEGWf4", "https://youtu.be/8qv8vljwxxU"] },
      ]},
      { id: "biu3", name: "الوحدة 3: الوراثة", reviewPage: 73,
        book: "كتاب الطالب لمادة العلوم الحياتية الصف الثاني عشر الفصل الثاني.pdf", lessons: [
        { id: "biu3l1", name: "وراثة الصفات المندلية", page: 10, hours: 3.5, yt: ["https://youtu.be/_yqRuEb4h-A", "https://youtu.be/OVVKZpGULPQ", "https://youtu.be/KCEMVVNrnS0", "https://youtu.be/3xjqsFIIFGs", "https://youtu.be/qCYHAQrZqXs", "https://youtu.be/UWwqKzCsjlI", "https://youtu.be/zULezXytHgk"] },
        { id: "biu3l2", name: "الوراثة بعد مندل", page: 22, hours: 4, yt: ["https://youtu.be/5lhxkp0br8c", "https://youtu.be/_bK9e6l_G_k", "https://youtu.be/mH3RsVN1Ho0", "https://youtu.be/hADUaz6u_6I", "https://youtu.be/RcAqkMFoImM", "https://youtu.be/--bAjPPdqTE", "https://youtu.be/CKKIXV0AKwo", "https://youtu.be/XekC8JENs8c"] },
        { id: "biu3l3", name: "الطفرات والاختلالات الوراثية", page: 41, hours: 2, yt: ["https://youtu.be/QazPpiAfzYc", "https://youtu.be/m8KNAlt-YcA", "https://youtu.be/oCsqqFovT-I", "https://youtu.be/1McvTWMqHwY"] },
        { id: "biu3l4", name: "التكنولوجيا الحيوية", page: 56, hours: 2, yt: ["https://youtu.be/ppaGlpXtgY8", "https://youtu.be/kl0SL_qZBmI", "https://youtu.be/YRsj_wR9Nr0", "https://youtu.be/przs0qNT-bs"] },
      ]},
      { id: "biu4", name: "الوحدة 4: التنوع الحيوي والمحافظة عليه", reviewPage: 106,
        book: "كتاب الطالب لمادة العلوم الحياتية الصف الثاني عشر الفصل الثاني.pdf", lessons: [
        { id: "biu4l1", name: "التنوع الحيوي والمخاطر التي تهدده", page: 82, hours: 1.5, yt: ["https://youtu.be/EODmFEnGt5c", "https://youtu.be/i4SmirhsuIE", "https://youtu.be/nB0E3_KLu3w"] },
        { id: "biu4l2", name: "حفظ التنوع الحيوي واستدامته", page: 95, hours: 1, yt: ["https://youtu.be/UJ7vqJPabRU"] },
      ]},
    ],
  },
];

// اختبار قصير يظهر لما تخلص كل دروس الوحدة. a = رقم الجواب الصح (يبدأ من 0)
const QUIZZES = {
  m1u1: [
    { q: "مشتقة e^(2x) هي:", o: ["e^(2x)", "2e^(2x)", "2x·e^(2x)", "e^(2x)/2"], a: 1 },
    { q: "مشتقة ln(x²+1) هي:", o: ["1/(x²+1)", "2x/(x²+1)", "2x·ln(x²+1)", "x/(x²+1)"], a: 1 },
    { q: "إذا y = sin(3x) فإن y′ =", o: ["cos(3x)", "3cos(3x)", "−3cos(3x)", "3sin(3x)"], a: 1 },
  ],
  m1u2: [
    { q: "النقاط الحرجة للاقتران f(x)=x³−3x عند:", o: ["x=0", "x=±1", "x=±3", "x=3"], a: 1 },
    { q: "إذا f″(x) > 0 على فترة، فمنحنى f على الفترة:", o: ["مقعر للأعلى", "مقعر للأسفل", "متناقص", "ثابت"], a: 0 },
    { q: "f(x)=x²−4x لها قيمة صغرى عند:", o: ["x=4", "x=−2", "x=2", "x=0"], a: 2 },
  ],
  m1u3: [
    { q: "i⁷ =", o: ["i", "−i", "1", "−1"], a: 1 },
    { q: "(2+3i)(2−3i) =", o: ["13", "−5", "4−9i", "5"], a: 0 },
    { q: "مقياس العدد 3+4i:", o: ["7", "25", "5", "√7"], a: 2 },
  ],
  m2u4: [
    { q: "∫ (1/x) dx =", o: ["x⁻²+C", "ln|x|+C", "1/x²+C", "e^x+C"], a: 1 },
    { q: "∫ e^(3x) dx =", o: ["3e^(3x)+C", "e^(3x)+C", "e^(3x)/3+C", "e^(x)/3+C"], a: 2 },
    { q: "∫ من 0 إلى 1 للمقدار 2x dx =", o: ["2", "1", "1/2", "0"], a: 1 },
  ],
  m2u5: [
    { q: "مقدار المتجه ⟨2, 3, 6⟩:", o: ["11", "7", "49", "√11"], a: 1 },
    { q: "⟨1,2,3⟩ · ⟨4,−5,6⟩ =", o: ["12", "32", "−12", "0"], a: 0 },
    { q: "يكون المتجهان متعامدين إذا كان ضربهما القياسي:", o: ["1", "سالباً", "صفراً", "يساوي مقدار كل منهما"], a: 2 },
  ],
  m2u6: [
    { q: "توقّع توزيع ذي الحدين عندما n=10 و p=0.3:", o: ["0.3", "3", "7", "2.1"], a: 1 },
    { q: "μ=50 و σ=5، القيمة المعيارية z للقيمة x=60:", o: ["1", "2", "10", "0.5"], a: 1 },
    { q: "توزيع هندسي p=0.5، احتمال أول نجاح بالمحاولة 3:", o: ["0.5", "0.25", "0.125", "0.375"], a: 2 },
  ],
  chu1: [
    { q: "حمض برونستد-لوري هو مادة:", o: ["تستقبل بروتون", "تمنح بروتون", "تستقبل زوج إلكترونات", "تمنح OH⁻"], a: 1 },
    { q: "pH لمحلول HCl تركيزه 0.01 M:", o: ["1", "2", "12", "0.01"], a: 1 },
    { q: "القاعدة المرافقة لـ NH₄⁺:", o: ["NH₃", "NH₂⁻", "H₃O⁺", "N₂"], a: 0 },
  ],
  chu2: [
    { q: "التأكسد هو:", o: ["كسب إلكترونات", "فقد إلكترونات", "كسب بروتونات", "فقد نيوترونات"], a: 1 },
    { q: "في الخلية الجلفانية يحدث التأكسد عند:", o: ["المهبط", "المصعد", "القنطرة الملحية", "الفولتميتر"], a: 1 },
    { q: "عدد تأكسد Mn في KMnO₄:", o: ["+2", "+4", "+7", "+6"], a: 2 },
  ],
  chu3: [
    { q: "إذا السرعة = k[A]² وضاعفنا [A]، السرعة تصير:", o: ["مثلين", "أربع أمثال", "نفسها", "نصفها"], a: 1 },
    { q: "العامل المساعد يزيد سرعة التفاعل لأنه:", o: ["يرفع درجة الحرارة", "يقلل طاقة التنشيط", "يزيد التركيز", "يغير ΔH"], a: 1 },
    { q: "وحدة ثابت السرعة k لتفاعل من الرتبة الأولى:", o: ["M/s", "s⁻¹", "M⁻¹s⁻¹", "بلا وحدة"], a: 1 },
  ],
  chu4: [
    { q: "إضافة HBr إلى البروبين (قاعدة ماركوفنيكوف) تعطي:", o: ["1-بروموبروبان", "2-بروموبروبان", "بروبان", "1,2-ثنائي بروموبروبان"], a: 1 },
    { q: "أكسدة كحول أولي أكسدة تامة تعطي:", o: ["كيتون", "حمض كربوكسيلي", "ألكين", "إيثر"], a: 1 },
    { q: "نزع الماء من الكحول (حذف) يعطي:", o: ["ألكين", "ألكان", "ألدهيد", "إستر"], a: 0 },
  ],
  biu1: [
    { q: "الوحدة البنائية للبروتينات:", o: ["الجلوكوز", "الحموض الأمينية", "النيوكليوتيدات", "الحموض الدهنية"], a: 1 },
    { q: "الإنزيمات تسرّع التفاعل لأنها:", o: ["ترفع طاقة التنشيط", "تخفض طاقة التنشيط", "تستهلك في التفاعل", "تغير نواتج التفاعل"], a: 1 },
    { q: "تُطلق الطاقة من ATP عند:", o: ["إضافة مجموعة فوسفات", "تحلل رابطة الفوسفات الطرفية", "تكوين DNA", "امتصاص الضوء"], a: 1 },
  ],
  biu2: [
    { q: "يتضاعف DNA في الطور:", o: ["G1", "S", "G2", "M"], a: 1 },
    { q: "الانقسام المتساوي ينتج:", o: ["4 خلايا مختلفة", "خليتين متطابقتين", "خلية واحدة", "خليتين نصف عدد الكروموسومات"], a: 1 },
    { q: "عملية النسخ تنتج من DNA:", o: ["بروتين", "mRNA", "DNA جديد", "حموض أمينية"], a: 1 },
  ],
  biu3: [
    { q: "تلقيح Aa × Aa (سيادة تامة) نسبة الطرز الشكلية:", o: ["1:1", "3:1", "1:2:1", "9:3:3:1"], a: 1 },
    { q: "فصيلة الدم AB مثال على:", o: ["سيادة تامة", "سيادة غير تامة", "سيادة مشتركة", "ارتباط بالجنس"], a: 2 },
    { q: "إنزيمات القطع تقطع DNA:", o: ["عشوائياً", "عند تسلسلات محددة", "عند نهاياته فقط", "في RNA فقط"], a: 1 },
  ],
  biu4: [
    { q: "أخطر تهديد للتنوع الحيوي عادةً:", o: ["تدمير الموائل", "الهجرة", "التكاثر", "التمثيل الضوئي"], a: 0 },
    { q: "غاز دفيئة رئيسي:", o: ["O₂", "N₂", "CO₂", "Ar"], a: 2 },
    { q: "المحميات الطبيعية مثال على حفظ:", o: ["خارج الموقع", "داخل الموقع", "بنوك البذور", "الاستنساخ"], a: 1 },
  ],
};

// تقدّم مبدئي بينطبّق مرة وحدة على المتصفح (ما بيمسح تقدّمك، بس بيرفعه)
// 2026-12-02: الرياضيات عند أ. محمد عدرة — خلصت لحد قاعدة السلسلة (فيديو 009)
// 2026-12-07: لسا عند الحلقة (009) قاعدة السلسلة ⇐ البداية منها. المكثف السريع للزنقة بس (مطفي).
const SEED = { v: 4, st: { m1u1l2: 2 }, sess: { m1: 9 },
  force: { st: { m1u1l3: 1 }, watched: ["TKbKCt65WhE", "YF6BVKrbrQI", "ox5h8orZKAk"], fast: { m1: false } } };

// ⚡ المسار السريع: «مكثف الطوارئ» لأ. محمد عدرة (مجاني). h = ساعات على سرعة 1.5x
// لما تحضر كل حصص مكثف الوحدة ⇐ كل دروس الوحدة بتصير «خلصت».
const FAST = {
  m1u1: { h: 10, yt: ["xPHgM2gdygE","E4uWpStf_5s","9ILRFRz9JZE","h6_mor0ckv0","Izjh87FjGB8","Yuh56zLi37s","7QQK-vNfRiM","QE7b-L1vIJU"] },
  m1u2: { h: 9.5, yt: ["dYVe_RoeeTY","lmguc68_Cas","mqPGYGzwfnA","yU0W8enVHaE","WlNkPSFT2aM","sRRypvEjCgw","XsBAmkLD7KY"] },
  m1u3: { h: 6.5, yt: ["abZqIps_a0Q","QDex-CFpQv0","SJl8-N2xcRQ","0lvdFbrlvyY","H5ExqE1hrSE"] },
};
