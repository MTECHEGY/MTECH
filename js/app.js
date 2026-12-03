
'use strict';
/* ================================================================
   M-Tech — سيارات مصر · سكربت التطبيق (إعادة كتابة نظيفة)
   نفس سلوك النسخة الأصلية بالضبط:
     1) البيانات        2) أدوات مساعدة     3) نافذة التفاصيل
     4) نقاط البانر     5) كاروسيل الموبايل  6) شريط الـ 25 خدمة
     7) النقر المفوَّض   8) الهاتف           9) زر العودة للأعلى
   ================================================================ */

/* ---------- 1) البيانات ---------- */
const PHONE_NUM = '01126255508';
const WA_URL = 'https://wa.me/201126255508';
/* صورة التقييم الذكي (WebP مضغوطة) تُحقن في بطاقتي البانر */
const AI_EVAL_IMG = 'images/ai-eval.webp';

const AI_EVAL_DATA={"t":"تقييم السيارة بالذكاء الاصطناعي (AI) — M-Tech","en":"AI Car Evaluation","intro":"تحليل فني ذكي يدمج قراءات الفحص الهندسي والكمبيوتر وقياسات الدهان والزنك مع بيانات العربية (الماركة، الموديل، سنة الصنع، والعداد) لتقديم تقييم واضح ومرتب يساعدك في اتخاذ قرار الشراء أو التفاوض بثقة.","howTitle":"كيف يعمل التقييم؟","howBody":"ربط القياسات بالواقع العملي: مقارنة القراءات الفنية والبيانات الحية بحالة العربية وعمرها التشغيلي بدلاً من عرض أرقام وأكواد مبهمة.","shiftTitle":"من الفحص التقليدي إلى التقييم الذكي قبل الشراء","shiftBody":"لا نكتفي بقراءة الأعطال أو أرقام سمك الدهان، بل نحلل نتائج الفحص وفق طبيعة وعمر وممشى كل سيارة لنقدم تقييماً واقعياً مدعوماً بالصور وتقارير PDF والملاحظات الفنية لتوضيح نقاط القوة والضعف قبل إتمام الشراء.","waMessage":"السلام عليكم، عايز أحجز فحص وتقييم السيارة بالذكاء الاصطناعي (AI)"};
const S={"galv":{"t":"فحص صاج العربية والجلفنة (+Zn)","en":"Paint & Zinc Check","short":"قياس سمك الدهان بالميكرون وفحص طبقة الزنك تحت البوية.","d":"بنقيس سمك الدهان على أجزاء الهيكل كلها (الأبواب، الرفارف، الكبوت، الشنطة، السقف) ونسجل القراءات بالميكرون. بعدها بنفحص طبقة الزنك تحت البوية ونقارن كل جزء بنظيره في الناحية التانية. القراءة العالية أو المختلفة بتدل على دهان أو معجون أو تغيير في الصاج، وبتتقيّم مع باقي الفحص.","w":"قبل شراء أو بيع أي عربية مستعملة، أو لو شاكك إنها اتعرضت لحادث."},"used":{"t":"فحص السيارات المستعملة قبل الشراء","en":"Pre-Purchase Inspection","short":"فحص شامل للهيكل والجلفنة والكمبيوتر والكهرباء قبل الشراء.","d":"فحص شامل في زيارة واحدة: سمك الدهان والجلفنة للهيكل، وقراءة كمبيوتر المحرك والفتيس وABS والإيرباج، والبيانات الحية، والبطارية والمارش والدينامو، والكهرباء، والموتور بالأندوسكوب لو لزم. وفي الآخر بتاخد صورة واضحة عن حالة العربية.","w":"قبل ما تدفع أو تتفق على السعر."},"ecu":{"t":"فحص كمبيوتر السيارة وكشف الأعطال","en":"ECU Scan & Live Data","short":"قراءة الأكواد وتحليلها ومتابعة البيانات الحية.","d":"بنوصل جهاز التشخيص بالعربية ونقرا أكواد الأعطال المخزنة في وحدات التحكم (محرك، فتيس، ABS، إيرباج وغيرها). وبنتابع البيانات الحية زي الحرارة والضغط وقراءات الحساسات أثناء التشغيل، عشان نعرف السبب الفعلي مش الكود بس.","w":"لما تنور لمبة في التابلوه، أو أداء العربية يتغير، أو قبل شراء مستعملة."},"act":{"t":"الاختبارات الوظيفية","en":"Actuation Test","short":"اختبار المكونات الإلكترونية والتأكد من استجابتها.","d":"بنبعت أوامر من الجهاز لمكونات في العربية (مراوح، ريلايهات، صمامات، طلمبات) تشغلها وتوقفها ونشوف هل بتستجيب. ده بيفرّق بين مكون بايظ ومشكلة في الأسلاك أو الكمبيوتر.","w":"لما تشك في مكون وعايز تتأكد قبل ما تغيره."},"tpms":{"t":"برمجة وتكويد حساس الإطارات","en":"TPMS","short":"بعد تغيير الحساسات أو الصيانة.","d":"بعد تركيب الحساسات الجديدة بنسجل كود كل حساس على كمبيوتر العربية، ونتأكد إن ضغط كل كاوتش ظاهر صح وإن لمبة الضغط اشتغلت وطفت بشكل سليم.","w":"بعد تغيير حساس أو كاوتش، أو لما لمبة الضغط تفضل منورة."},"sgw":{"t":"فك حماية الأنظمة الحديثة","en":"SGW / Unlock","short":"حسب دعم السيارة والجهاز.","d":"بعض العربيات الحديثة فيها بوابة حماية بتمنع الأجهزة من الوصول لأنظمة معينة. بنتعامل معاها بالجهاز والأسلوب المناسبين عشان نقدر نعمل التشخيص أو البرمجة المطلوبة. حسب دعم السيارة والجهاز.","w":"لما التشخيص أو الريست يرفض يشتغل على عربية حديثة."},"parasitic":{"t":"فحص البطارية والدينامو وتسريب الكهرباء","en":"Parasitic Draw","short":"تحديد مصدر استهلاك التيار غير الطبيعي.","d":"بنختبر صحة البطارية وشحن الدينامو، وبعدين نقيس التيار اللي بيتسحب والعربية مقفولة ونفصل الدوائر واحدة واحدة لحد ما نعرف أنهي دايرة بتستهلك أكتر من الطبيعي.","w":"لو البطارية بتفضى بسرعة أو العربية مش بتدور بعد ما تقف كام يوم."},"short":{"t":"إصلاح وتتبع شورت الكهرباء والضفائر","en":"Short Circuit Tracing","short":"تحديد مكان القطع أو الشورت من غير فك عشوائي.","d":"بنتتبع مسار الضفيرة بالقياس والفحص عشان نحدد مكان القطع أو التلامس بدل فك التابلوه والضفائر بشكل عشوائي، وبعدين بنصلح الموضع المتأثر.","w":"فيوزات بتتحرق باستمرار، أو عطل كهربا بيظهر ويختفي."},"endo":{"t":"فحص الموتور بكاميرا الأندوسكوب","en":"Endoscope","short":"فحص غرف الاحتراق والأماكن الصعبة بدون فك غير ضروري.","d":"بندخل كاميرا رفيعة من فتحة البوجيه أو الرشاش أو أي فتحة مناسبة، ونشوف سطح السلندر والصمامات وأي ترسبات أو خدوش من غير فك الموتور.","w":"لو فيه شك في حالة الموتور من جوه، أو قبل شراء عربية مستعملة."},"steer":{"t":"برمجة حساس زاوية الدركسيون","en":"Steering Angle SAS","short":"معايرة بعد الصيانة أو ضبط الزوايا.","d":"بنظبط الحساس والدركسيون مستقيم عشان الكمبيوتر يعرف نقطة الصفر، وبعدين نتأكد من قراءة الزاوية. ده مهم لأنظمة الثبات والمساعدة في الدركسيون.","w":"بعد ضبط الزوايا أو صيانة العفشة والدركسيون، أو لو نورت لمبة نظام الثبات."},"sun":{"t":"تكويد فتحة السقف والبانوراما","en":"Sunroof Initialization","short":"إعادة التهيئة للأنظمة المدعومة.","d":"بنشغل إجراء التهيئة بالجهاز عشان موتور الفتحة يتعلم حدود الفتح والقفل من الأول، فترجع تتحرك بسلاسة وتقفل كامل. حسب دعم السيارة.","w":"بعد فصل البطارية، أو لما الفتحة ما بتقفلش كامل أو بتتحرك بشكل غريب."},"absb":{"t":"سحب الهواء من فرامل ABS بالكمبيوتر","en":"ABS Bleeding","short":"نزف الهواء من النظام ووحدة ABS إلكترونيًا.","d":"بنشغل مضخة وحدة ABS بالجهاز أثناء نزف الفرامل عشان نطلّع الهواء المحبوس جوه الوحدة، اللي النزف العادي مش بيوصله.","w":"بعد فك وحدة ABS، أو لما الدواسة تفضل طرية بعد تغيير زيت الفرامل."},"oil":{"t":"تصفير لمبة صيانة الزيت","en":"Oil Service Reset","short":"إعادة ضبط المؤشر بعد تغيير الزيت والفلتر.","d":"بعد تغيير الزيت والفلتر بنصفّر عداد الصيانة من الجهاز، فتختفي رسالة أو لمبة الصيانة وتبدأ العد من جديد.","w":"بعد كل تغيير زيت."},"gear":{"t":"تكييف الفتيس","en":"Gearbox Adaptation","short":"للفتيس الأوتوماتيك وCVT في الأنظمة المدعومة.","d":"الفتيس الأوتوماتيك وCVT بيتعلم من طريقة القيادة. بنمسح قيم التعلم أو بنعمل إجراء التكييف بعد الصيانة عشان يرجع يعشق بنعومة. حسب الأنظمة المدعومة.","w":"بعد صيانة الفتيس أو تغيير زيته، أو لو التعشيق فيه خبطة أو تأخير."},"inj":{"t":"تكويد الرشاشات","en":"Injector Coding","short":"تسجيل الأكواد حسب نوع السيارة ونظام الحقن.","d":"بنسجل كود كل رشاش (أو قيم معايرته) في الكمبيوتر عشان كمية البنزين أو السولار والتوقيت يطلعوا صح. الكود بيختلف حسب نوع السيارة ونظام الحقن.","w":"بعد تغيير رشاش أو كمبيوتر المحرك."},"epb":{"t":"فرامل اليد الإلكترونية","en":"EPB Service Mode","short":"إعادة التهيئة عند تغيير التيل أو الصيانة.","d":"بنحوّل الفرامل الإلكترونية لوضع الخدمة عشان الكاليبر يرجع لورا ونقدر نغيّر التيل، وبعد الشغل بنعمل تهيئة عشان الشد يتظبط.","w":"عند تغيير تيل الفرامل الخلفي أو صيانتها."},"batt":{"t":"تسجيل ومطابقة البطارية","en":"Battery Registration","short":"للسيارات اللي بتطلب برمجة في إدارة الطاقة.","d":"بنبلغ كمبيوتر العربية إن البطارية اتغيرت ونسجل نوعها وسعتها، عشان نظام إدارة الشحن يشتغل صح ويحافظ على عمر البطارية الجديدة.","w":"بعد تغيير البطارية في العربيات اللي بتطلب كده."},"dpf":{"t":"تجديد فلتر الديزل","en":"DPF Regeneration","short":"بعد التأكد من سلامة النظام.","d":"بعد ما نتأكد إن النظام سليم ومفيش عطل تاني، بنشغل التجديد من الجهاز عشان السناج المتراكم في فلتر عادم الديزل يتحرق ويرجع الأداء.","w":"لما تنور لمبة الفلتر أو الأداء يقل في عربية ديزل."},"egr":{"t":"تكييف صمام EGR","en":"EGR Adaptation","short":"تهيئة إلكترونية حسب نظام السيارة.","d":"بنعمل تهيئة إلكترونية لصمام العادم المرتجع بعد التنظيف أو التغيير عشان الكمبيوتر يتعلم وضعه الصحيح. حسب نظام السيارة.","w":"بعد تنظيف أو تغيير الصمام."},"tread":{"t":"قياس عمق ونقشة الكاوتش","en":"Tire Tread Check","short":"معرفة حالة الإطارات بدقة.","d":"بنقيس عمق النقشة في أكتر من نقطة على كل كاوتش، وبنبص على التآكل غير المتساوي اللي ممكن يدل على مشكلة في الزوايا أو العفشة.","w":"قبل السفر، أو لما تشتري عربية مستعملة."},"immo":{"t":"إعادة ضبط مانع التشغيل","en":"Immobilizer Reset","short":"إعادة ضبط مانع التشغيل وتسجيل المفاتيح.","d":"مانع التشغيل بيربط مفتاح العربية بالكمبيوتر. بنعيد ضبطه أو تسجيل المفاتيح من الجهاز بعد عطل أو تغيير وحدة. حسب دعم السيارة والجهاز.","w":"لو العربية مش بتدور ولمبة مانع السرقة ظاهرة، أو بعد تغيير كمبيوتر أو مفتاح."},"throttle":{"t":"إعادة تعلم الترتل","en":"Throttle Relearn","short":"معايرة وضع القفل والفتح وتثبيت الدوران الحر.","d":"بعد تنظيف الترتل أو تغييره بنمسح قيم التعلم القديمة ونعمل إجراء المعايرة بالجهاز، عشان الكمبيوتر يتعرف على وضع القفل والفتح ويثبت الدوران الحر.","w":"لو الدوران غير ثابت أو العربية بتفصل بعد تنظيف الترتل أو تغييره."},"brake":{"t":"إعادة ضبط الفرامل","en":"Brake Reset","short":"إعادة ضبط نظام الفرامل وتصفير مؤشر التآكل.","d":"بعد تغيير التيل أو الأقراص بنعمل إعادة ضبط لنظام الفرامل ونصفّر مؤشر التآكل، وده بيشمل الفرامل الإلكترونية في بعض العربيات.","w":"بعد تغيير تيل أو أقراص الفرامل."},"air":{"t":"معايرة التعليق الهوائي","en":"Air Level Calibration","short":"معايرة حساسات الارتفاع وضبط المستوى المرجعي.","d":"بنعاير حساسات الارتفاع في نظام التعليق الهوائي ونظبط مستوى الارتفاع المرجعي من الجهاز، عشان العربية تقف مستوية والنظام يتحكم صح.","w":"بعد صيانة أو تغيير مساعد أو حساس ارتفاع، أو لو العربية مايلة أو واطية."},"afl":{"t":"معايرة الإضاءة الأمامية","en":"Adaptive Front Lighting","short":"معايرة موتورات الكشافات المتكيفة وحساسات الارتفاع.","d":"في العربيات اللي كشافاتها بتتحرك مع الدركسيون، بنعاير موتورات الكشافات وحساسات الارتفاع عشان الشعاع يتوجه صح.","w":"بعد تغيير كشاف أو حساس أو صيانة، أو لو ظهر عطل في الإضاءة المتكيفة."}};
const O={"eu":{"t":"عربيات أوروبية","d":"بنفحص العربيات الأوروبية: الهيكل والدهان والجلفنة، والكمبيوتر والأنظمة الإلكترونية. بعض الخدمات حسب دعم الموديل والجهاز، اسأل عن موديلك."},"as":{"t":"عربيات آسيوية","d":"بنفحص العربيات الآسيوية فحص شامل للهيكل والدهان والكمبيوتر والكهرباء. اسأل عن موديلك بالتحديد."},"us":{"t":"عربيات أمريكية","d":"بنفحص العربيات الأمريكية وأنظمتها الإلكترونية. بعض الخدمات حسب دعم الموديل والجهاز، اسأل عن موديلك."}};
const G={"r15":{"t":"16 وظيفة ريست وبرمجة متقدمة","sub":"اختار الوظيفة اللي عايز تعرف تفاصيلها:","items":["oil","immo","throttle","absb","brake","dpf","tpms","steer","inj","gear","batt","egr","sun","air","afl","epb"]},"adv":{"t":"ABS وEGR وأنظمة متقدمة","sub":"اختار الخدمة:","items":["absb","egr","brake","epb","steer"]},"all":{"t":"كل خدماتنا (25 خدمة)","sub":"اختار الخدمة اللي عايز تعرف تفاصيلها:","items":["galv","used","ecu","act","tpms","sgw","parasitic","short","endo","steer","sun","absb","oil","gear","inj","epb","batt","dpf","egr","tread","immo","throttle","brake","air","afl"]}};
const H={"d":[[1068,65,1195,112,"scroll:top","الرئيسية"],[870,65,995,112,"all","خدماتنا"],[660,65,830,112,"scroll:zinc-check","أجهزتنا المتطورة وفحص الجلفنة"],[515,65,620,112,"scroll:used-check","عن المركز"],[380,65,480,112,"scroll:services-carousel","كل الخدمات"],[260,65,350,112,"scroll:contact-info","اتصل بنا"],[20,55,245,130,"scroll:top","M-Tech سيارات مصر"],[420,400,790,448,"all","خدماتنا الشاملة (25 خدمة)"],[969,462,1195,578,"tread",""],[733,462,962,578,"tpms",""],[502,462,721,578,"act",""],[267,462,489,578,"ecu",""],[16,462,253,578,"galv",""],[969,589,1195,706,"used",""],[733,589,962,706,"endo",""],[502,589,721,706,"short",""],[267,589,489,706,"parasitic",""],[16,589,253,706,"sgw",""],[340,718,870,758,"r15","16 وظيفة ريست وبرمجة متقدمة"],[964,765,1190,835,"brake",""],[731,765,954,835,"absb",""],[499,765,722,835,"throttle",""],[266,765,489,835,"immo",""],[21,765,257,835,"oil",""],[964,841,1190,911,"gear",""],[731,841,954,911,"inj",""],[499,841,722,911,"steer",""],[266,841,489,911,"tpms",""],[21,841,257,911,"dpf",""],[964,917,1190,988,"afl",""],[731,917,954,988,"air",""],[499,917,722,988,"sun",""],[266,917,489,988,"egr",""],[21,917,257,988,"batt",""],[20,1044,285,1067,"ecu","جهاز فحص كمبيوتر متطور"],[20,1068,285,1089,"endo","Endoscope Camera"],[20,1090,285,1112,"galv","Paint Thickness Gauge"],[20,1113,285,1138,"galv","UV Paint Detector"],[295,1040,535,1138,"r15","أحدث الأجهزة والتقنيات"],[630,1045,775,1076,"eu",""],[630,1078,775,1109,"as",""],[630,1111,775,1142,"us",""],[1050,1042,1192,1140,"eu","عربيات أوروبية"],[912,1042,1048,1140,"as","عربيات آسيوية"],[782,1042,910,1140,"us","عربيات أمريكية"],[20,1155,280,1275,"used","دقة في الفحص وضمان في الخدمة"],[290,1160,605,1265,"https://wa.me/201126255508","واتساب"],[612,1155,890,1275,"scroll:contact-info","العنوان ومواعيد العمل"],[898,1155,1192,1275,"https://share.google/cJjKy1dFX8UIgLnus","الخريطة"]],"mt":[[6,6,110,100,"all","كل الخدمات"]],"mb":[[120,72,300,147,"eu",""],[380,72,550,147,"as",""],[625,72,795,147,"us",""],[20,167,457,282,"https://wa.me/201126255508","واتساب"],[483,167,920,282,"https://share.google/cJjKy1dFX8UIgLnus","الخريطة"],[20,302,920,417,"https://share.google/cJjKy1dFX8UIgLnus","الخريطة"]]};
const CARDS_MAIN6=[{"k":"r15","lbl":"15 وظيفة ريست وبرمجة متقدمة","img":"images/cards/r15.jpg"},{"k":"ecu","lbl":"فحص كمبيوتر وكشف الأعطال","img":"images/cards/ecu.jpg"},{"k":"galv","lbl":"فحص صاج العربية والجلفنة (+Zn)","img":"images/cards/galv.jpg"},{"k":"adv","lbl":"ABS و EGR وأنظمة متقدمة","img":"images/cards/adv.jpg"},{"k":"parasitic","lbl":"فحص البطارية والدينامو","img":"images/cards/parasitic.jpg"},{"k":"tpms","lbl":"برمجة وتكويد حساس TPMS","img":"images/cards/tpms.jpg"}];
const CARDS6=[{"k":"tread","img":"images/cards/tread.jpg","lbl":"قياس عمق ونقشة الكاوتش"},{"k":"act","img":"images/cards/act.jpg","lbl":"الاختبارات الوظيفية"},{"k":"used","img":"images/cards/used.jpg","lbl":"فحص مستعملة قبل الشراء"},{"k":"endo","img":"images/cards/endo.jpg","lbl":"فحص الموتور بكاميرا الأندوسكوب"},{"k":"short","img":"images/cards/short.jpg","lbl":"إصلاح وتتبع شورت الكهرباء"},{"k":"sgw","img":"images/cards/sgw.jpg","lbl":"فك حماية الأنظمة SGW / Unlock"}];
const R16=[["oil","تصفير لمبة الزيت"],["immo","مانع التشغيل"],["throttle","تعلم الترتل"],["absb","سحب هواء ABS"],["brake","ضبط الفرامل"],["dpf","تجديد فلتر DPF"],["tpms","حساسات الإطارات"],["steer","زاوية الدركسيون"],["inj","تكويد الرشاشات"],["gear","تكييف الفتيس"],["batt","مطابقة البطارية"],["egr","تكييف EGR"],["sun","تهيئة فتحة السقف"],["air","التعليق الهوائي"],["afl","الإضاءة الأمامية"],["epb","فرامل اليد EPB"]];
const CORE_ALL=[["galv","فحص الصاج والجلفنة"],["used","فحص قبل الشراء"],["ecu","فحص كمبيوتر ECU"],["parasitic","تسريب الكهرباء"],["act","الاختبارات الوظيفية"],["short","تتبع شورت الضفائر"],["endo","كاميرا الأندوسكوب"],["sgw","فك حماية SGW"],["tread","عمق ونقشة الكاوتش"],["tpms","تكويد حساس TPMS"],["epb","فرامل اليد EPB"],["all","كل الخدمات (25) ☰"]];

/* ---------- 1ب) أيقونات الخدمات المصغّرة المتحركة (25 أيقونة) ---------- */
/* لكل خدمة أيقونة SVG خاصة بها بنفس ستايل أيقونات الخطوات:
   خط رفيع سماوي مع لمسات زمردية، وحركة خفيفة transform/opacity فقط */
const SVC_ICONS = {
  /* فحص الصاج والجلفنة: لوح صاج بطبقة زنك زمردية نابضة */
  galv:      '<rect x="4" y="6" width="16" height="12" rx="2"/><path d="M4 10.5h16" opacity=".45"/><g class="sv-a sv-pulse"><path d="M4 14.5h16" stroke="#22e58a"/></g>',
  /* فحص قبل الشراء: تقرير بعلامة صح زمردية */
  used:      '<rect x="5" y="4.5" width="14" height="16" rx="2"/><path d="M9 3h6v3H9z"/><g class="sv-a sv-pulse"><path d="M9 13.5l2.2 2.2 4-4.6" stroke="#22e58a"/></g>',
  /* فحص الكمبيوتر: شريحة إلكترونية بموجة مسح */
  ecu:       '<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 7V4.5M14 7V4.5M10 19.5V17M14 19.5V17M7 10H4.5M7 14H4.5M19.5 10H17M19.5 14H17"/><g class="sv-a sv-ring"><circle cx="12" cy="12" r="9" stroke-opacity=".5"/></g>',
  /* الاختبارات الوظيفية: مفتاح تشغيل بيتحرك */
  act:       '<rect x="4" y="8.5" width="16" height="7" rx="3.5"/><g class="sv-a sv-knob"><circle cx="15.5" cy="12" r="2.1" fill="currentColor" stroke="none"/></g>',
  /* حساس الإطارات: عجلة + إشارة لاسلكية */
  tpms:      '<circle cx="9" cy="15" r="5"/><circle cx="9" cy="15" r="1.6"/><g class="sv-a sv-pulse"><path d="M15.5 4.5a9 9 0 0 1 4 4"/></g><g class="sv-a sv-pulse2"><path d="M13.5 7a6 6 0 0 1 3.5 3.5"/></g>',
  /* SGW: قفل بيتفتح */
  sgw:       '<rect x="6" y="11" width="12" height="9" rx="2"/><g class="sv-a sv-open"><path d="M9 11V7.5a3 3 0 0 1 6 0V11"/></g>',
  /* تسريب الكهرباء: بطارية بشرارة تصريف */
  parasitic: '<rect x="4" y="8" width="14" height="9" rx="2"/><path d="M18 10h2.5v5H18"/><g class="sv-a sv-pulse2"><path d="M10.6 9.8l-2.1 2.7h1.8l-1.3 2.7 3.3-3.6h-1.9l1.2-1.8Z" fill="currentColor" stroke="none"/></g>',
  /* الشورت: سلك مقطوع بشرارة في نقطة القصور */
  short:     '<path d="M3.5 12h5.2"/><path d="M15.3 12h5.2"/><g class="sv-a sv-spark"><path d="M12 8.6l.85 2.55 2.55.85-2.55.85-.85 2.55-.85-2.55-2.55-.85 2.55-.85Z" fill="currentColor" stroke="none"/></g>',
  /* الأندوسكوب: كاميرا بأشعة إضاءة زمردية */
  endo:      '<path d="M3.5 19.5c.4-5.5 3.2-8 6.8-8.6"/><circle cx="13.2" cy="9.8" r="2.8"/><circle cx="13.2" cy="9.8" r=".9" fill="currentColor" stroke="none"/><g class="sv-a sv-pulse"><path d="M17.5 6l1.4-1.4M19 9.5h1.8M16.4 3.9l.7-1.7" stroke="#22e58a"/></g>',
  /* الدركسيون: كيتون بعلامة تدور حول الحافة */
  steer:     '<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.2"/><path d="M4.5 12h5.3M14.2 12h5.3M12 14.2v5.2"/><g class="sv-a sv-orbit"><circle cx="12" cy="4.6" r="1.25" fill="currentColor" stroke="none"/></g>',
  /* فتحة السقف: لوح البانوراما بيزحف */
  sun:       '<rect x="3.5" y="9.5" width="17" height="8" rx="2"/><g class="sv-a sv-slide"><rect x="6.5" y="12" width="6" height="3" rx="1"/></g><rect x="14.5" y="12" width="3" height="3" rx="1" opacity=".4"/>',
  /* ABS: طبل فرامل بفقاعات هواء بتطلع */
  absb:      '<circle cx="9" cy="14.5" r="5.5"/><circle cx="9" cy="14.5" r="2"/><g class="sv-a sv-rise"><circle cx="16.5" cy="16.5" r="1.1"/></g><g class="sv-a sv-rise2"><circle cx="19" cy="18" r=".8"/></g>',
  /* الزيت: جرة زيت بنقطة بتسيح */
  oil:       '<path d="M5 17.5h9.5L19 13l-2.6-1"/><path d="M8 17.5v-2.6a3.2 3.2 0 0 1 3.2-3.2h.8"/><g class="sv-a sv-drop"><path d="M19.3 15.5c.9 1.1.9 2.1 0 2.8-.9-.7-.9-1.7 0-2.8Z" fill="currentColor" stroke="none"/></g>',
  /* الفتيس: ترس بيلف */
  gear:      '<circle cx="12" cy="12" r="4"/><g class="sv-a sv-spin2"><path d="M12 4v2.4M12 17.6V20M4 12h2.4M17.6 12H20M6.3 6.3l1.7 1.7M16 16l1.7 1.7M17.7 6.3L16 8M8 16l-1.7 1.7"/></g>',
  /* الرشاشات: بخاخ بقطيرات نابضة */
  inj:       '<rect x="9.5" y="3.5" width="5" height="6" rx="1"/><path d="M10.6 9.5L12 14l1.4-4.5"/><g class="sv-a sv-pulse2"><circle cx="12" cy="17.5" r=".9" fill="currentColor" stroke="none"/><circle cx="9.4" cy="16.6" r=".75" fill="currentColor" stroke="none"/><circle cx="14.6" cy="16.6" r=".75" fill="currentColor" stroke="none"/></g>',
  /* الفرامل اليد الإلكترونية: رمز ( ! ) بيلمع */
  epb:       '<path d="M6.5 5.5a9.3 9.3 0 0 0 0 13"/><path d="M17.5 5.5a9.3 9.3 0 0 1 0 13"/><path d="M12 7.6v4.9"/><g class="sv-a sv-blink"><circle cx="12" cy="16.2" r="1" fill="currentColor" stroke="none"/></g>',
  /* تسجيل البطارية: بطارية بعلامة مطابقة */
  batt:      '<rect x="4" y="8" width="14" height="9" rx="2"/><path d="M18 10h2.5v5H18"/><g class="sv-a sv-pulse"><path d="M8 12.6l1.8 1.8 3.2-3.7" stroke="#22e58a"/></g>',
  /* DPF: فلتر بجزيئات بتتحول لسهم تجديد */
  dpf:       '<rect x="5.5" y="9" width="11" height="6" rx="3"/><path d="M19.5 10.5l2.2 1.5-2.2 1.5"/><g class="sv-a sv-pulse2"><circle cx="8.5" cy="12" r=".8" fill="currentColor" stroke="none"/><circle cx="11.2" cy="12" r=".8" fill="currentColor" stroke="none"/><circle cx="13.9" cy="12" r=".8" fill="currentColor" stroke="none"/></g>',
  /* EGR: صمام بسهم دوران */
  egr:       '<circle cx="10.5" cy="13.5" r="4.2"/><g class="sv-a sv-orbit2"><path d="M16.6 6.5a8.2 8.2 0 1 0 3 6.3"/><path d="M20.3 6.2l-.2 4.3-3.8-1.7"/></g>',
  /* الكاوتش: نقشة المداس مع مؤشر عمق بيتحرك */
  tread:     '<rect x="4.5" y="9" width="15" height="7" rx="3.5"/><path d="M8.5 9v2.6M12 9v2.6M15.5 9v2.6" opacity=".5"/><g class="sv-a sv-bob"><path d="M12 3.5v3.4M10.4 5.3L12 7l1.6-1.7"/></g>',
  /* مانع التشغيل: مفتاح بإشارة استقبال */
  immo:      '<circle cx="8" cy="9.5" r="3.4"/><path d="M10.4 11.9l7.1 7.1M15.3 17.2l1.9-1.9M13.2 15.1l1.5-1.5"/><g class="sv-a sv-pulse"><path d="M14.2 3.9a7.5 7.5 0 0 1 5.6 5.6"/></g><g class="sv-a sv-pulse2"><path d="M15 1.9a10 10 0 0 1 7 7" opacity=".55"/></g>',
  /* الترتل: صمام فراشة بيفتح ويقفل */
  throttle:  '<circle cx="12" cy="12" r="7.5"/><g class="sv-a sv-flap"><path d="M7.2 7.2l9.6 9.6"/></g><circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none"/>',
  /* الفرامل: قرص فرامل بعلامة بتلف حواليه */
  brake:     '<circle cx="10.5" cy="13" r="5.6"/><circle cx="10.5" cy="13" r="2"/><g class="sv-a sv-orbit3"><circle cx="10.5" cy="6.8" r="1.05" fill="currentColor" stroke="none"/></g><path d="M16.8 8.2l3 2.2"/>',
  /* التعليق الهوائي: مساعده بسهم ضغط بيطلع وينزل */
  air:       '<rect x="9.5" y="3.5" width="5" height="6" rx="1.2"/><path d="M12 9.5v6.5"/><path d="M8.5 19.5h7"/><g class="sv-a sv-bob2"><path d="M17.5 8v8M15.6 9.9L17.5 8l1.9 1.9M15.6 14.1l1.9 1.9 1.9-1.9"/></g>',
  /* الإضاءة الأمامية: فانوس بشعاع زمردي نابض */
  afl:       '<path d="M13 6.5h2.3a5.5 5.5 0 0 1 0 11H13z"/><g class="sv-a sv-pulse"><path d="M3.5 9h6.2M3.5 12h6.2M3.5 15h6.2" stroke="#22e58a"/></g>',
};

/* بادج الأيقونة: مع تأخير متدرج حسب ترتيب الكارت */
const svcIcon = (k, idx) => {
  const body = SVC_ICONS[k] || '<circle cx="12" cy="12" r="7.5"/>';
  return '<span class="svc-ic" aria-hidden="true" style="--d:' + ((idx % 7) * 0.16).toFixed(2) + 's">'
    + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" focusable="false">' + body + '</svg></span>';
};
const svcIconSm = (k, idx) => svcIcon(k, idx).replace('class="svc-ic"', 'class="svc-ic svc-ic-sm"');

/* ---------- 2) أدوات مساعدة واللغة ---------- */
let currentLang = 'ar';
const esc = (str) => String(str).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[c]));
/* يلفّ (+Zn) داخل bdi حتى تظهر الأقواس بالاتجاه الصحيح */
const fmtBidi = (str) => esc(str).replace(/\(\+Zn\)/g, '<bdi dir="ltr" class="bidi-ltr">(+Zn)</bdi>');
const waBtn = (t) => '<a class="btn wa" href="' + WA_URL + '?text=' + encodeURIComponent(t) + '" target="_blank" rel="noopener noreferrer">' + (currentLang === 'en' ? 'Book or Ask on WhatsApp' : 'احجز أو اسأل على واتساب') + '</a>';
const closeBtn = () => '<button class="btn line" type="button" id="dlgC">' + (currentLang === 'en' ? 'Back' : 'رجوع') + '</button>';

/* ---------- 2ب) قاموس الإنجليزية الكامل للخدمات والنوافذ والكاروسيل ---------- */
const S_EN = {
  galv:      { t: 'Body & Zinc (+Zn) Inspection', cat: 'BODY & PAINT', short: 'Paint micron measurement & zinc galvanization testing beneath the paint.', d: 'We measure paint thickness in microns across every body panel (doors, fenders, hood, trunk, roof) and test the underlying zinc galvanization layer, comparing left vs. right symmetry. Elevated or mismatched readings reveal repainting, body filler, welding, or panel replacement.', w: 'Before buying or selling any used car, or if you suspect prior accident repairs.' },
  used:      { t: 'Pre-Purchase Used Car Inspection', cat: 'PRE-PURCHASE', short: 'Comprehensive body, zinc (+Zn), ECU computer & electrical check before buying.', d: 'Complete single-visit inspection covering micron paint & zinc (+Zn) body check, engine/gearbox/ABS/airbag computer diagnostics, Live Data analysis, battery/starter/alternator testing, electrical check, and endoscope inspection when needed—giving you clear documented proof before paying.', w: 'Before paying a deposit or agreeing on the final price of a used vehicle.' },
  ecu:       { t: 'ECU Diagnostics & Live Data Scan', cat: 'DIAGNOSTICS', short: 'Fault code reading, analysis & real-time Live Data sensor monitoring.', d: 'We connect advanced diagnostic scanners to read stored and pending fault codes across control modules (Engine, Transmission, ABS, Airbag, etc.) while monitoring real-time Live Data (temperatures, pressures, fuel trims, sensor values) to pinpoint root causes rather than guessing.', w: 'When a dashboard warning light appears, performance drops, or before buying a used car.' },
  act:       { t: 'Bi-Directional Actuation Tests', cat: 'DIAGNOSTICS', short: 'Active electronic component command testing to verify real response.', d: 'We send direct commands from the diagnostic scanner to vehicle actuators (cooling fans, relays, solenoids, fuel pumps, valves) to turn them on/off and observe response—distinguishing a faulty part from wiring or ECU issues.', w: 'When suspecting a component and wanting proof before replacing it.' },
  tpms:      { t: 'TPMS Sensor Coding & Programming', cat: 'CODING & RESET', short: 'Pairing new tire pressure sensors & clearing warning lights.', d: 'After replacing tire pressure sensors, we register each sensor ID to the vehicle ECU, verify accurate individual tire pressure readings, and confirm the dashboard TPMS warning turns off properly.', w: 'After replacing a sensor or tire, or when the TPMS warning light stays on.' },
  sgw:       { t: 'Security Gateway (SGW) Unlock', cat: 'SECURITY ACCESS', short: 'Authorized diagnostic access for protected modern vehicles (subject to model support).', d: 'Modern vehicles restrict diagnostic writes and resets behind a Security Gateway (SGW) firewall. We handle supported SGW vehicles using authorized access tools so diagnostics and coding can proceed safely.', w: 'When standard scanners are blocked from performing diagnostics or resets on newer cars.' },
  parasitic: { t: 'Battery, Alternator & Parasitic Draw Test', cat: 'ELECTRICAL', short: 'Pinpointing abnormal current drain that empties the battery when parked.', d: 'We test battery health and alternator charging output, then measure standby amperage draw with the vehicle locked and isolate circuits one by one until the exact power-draining circuit is identified.', w: 'If the battery drains quickly or the car fails to start after sitting parked for a few days.' },
  short:     { t: 'Short Circuit & Wiring Harness Tracing', cat: 'ELECTRICAL', short: 'Locating broken wires or short circuits without random disassembly.', d: 'We trace wiring harnesses using targeted measurement and testing equipment to pinpoint the exact break or short rather than tearing apart the dashboard or looms blindly, then repair the affected section cleanly.', w: 'When fuses blow repeatedly or an electrical fault appears intermittently.' },
  endo:      { t: 'Engine Endoscope Camera Inspection', cat: 'ENGINE CHECK', short: 'Inspecting combustion chambers & internal cylinders without teardown.', d: 'We insert a slim HD borescope camera through the spark plug, injector, or access port to inspect cylinder walls, pistons, valves, carbon buildup, or scoring without disassembling the engine.', w: 'When internal engine wear is suspected or before purchasing a used vehicle.' },
  steer:     { t: 'Steering Angle Sensor (SAS) Calibration', cat: 'CODING & RESET', short: 'Zero-point calibration after wheel alignment or suspension work.', d: 'With the steering wheel centered straight ahead, we reset the Steering Angle Sensor zero point and verify live angle tracking—essential for ESP stability control and electric power steering.', w: 'After wheel alignment, suspension/steering repair, or when the stability light turns on.' },
  sun:       { t: 'Sunroof & Panorama Initialization', cat: 'CODING & RESET', short: 'Relearning open/close limits on supported sunroof systems.', d: 'We run the factory initialization procedure so the sunroof motor relearns full open, close, and anti-pinch travel limits for smooth one-touch operation (subject to vehicle support).', w: 'After battery disconnection or when the sunroof stops closing fully or moves unevenly.' },
  absb:      { t: 'Computerized ABS Brake Bleeding', cat: 'DIAGNOSTICS', short: 'Electronic ABS pump actuation to purge trapped air.', d: 'We electronically activate the ABS hydraulic pump and valves during brake bleeding to expel trapped air inside the ABS modulator that manual bleeding cannot reach.', w: 'After removing an ABS module or when the brake pedal remains spongy after fluid replacement.' },
  oil:       { t: 'Oil Service Indicator Reset', cat: 'CODING & RESET', short: 'Resetting the maintenance counter after oil & filter service.', d: 'After changing engine oil and filter, we reset the ECU service interval so dashboard maintenance alerts clear and start a fresh cycle.', w: 'After every scheduled oil and filter change.' },
  gear:      { t: 'Automatic / CVT Gearbox Adaptation', cat: 'CODING & RESET', short: 'Clearing & relearning shift values on supported automatic & CVT gearboxes.', d: 'Automatic and CVT transmissions adapt to driving habits. After service or fluid change, we reset learned values or run adaptation procedures to restore smooth shifting (subject to model support).', w: 'After transmission repair or oil change, or when experiencing harsh/delayed shifts.' },
  inj:       { t: 'Fuel Injector Coding', cat: 'CODING & RESET', short: 'Writing injector calibration codes to the engine ECU.', d: 'We program each injector’s calibration code into the engine computer so fuel delivery quantity and injection timing match factory specifications for your engine type.', w: 'After replacing fuel injectors or the engine ECU.' },
  epb:       { t: 'Electronic Parking Brake (EPB) Service Mode', cat: 'CODING & RESET', short: 'Safe caliper retraction & recalibration during rear pad service.', d: 'We place the electronic parking brake into service mode to retract the rear calipers safely for brake pad replacement, then run post-service calibration to set proper clamping force.', w: 'Whenever replacing or servicing rear brake pads on EPB-equipped vehicles.' },
  batt:      { t: 'Battery Registration & BMS Coding', cat: 'CODING & RESET', short: 'Registering battery type & capacity for smart charging vehicles.', d: 'We notify the vehicle Battery Management System (BMS) of the new battery specifications and capacity so alternator charging voltage adjusts properly and extends battery life.', w: 'After replacing the battery on vehicles equipped with smart energy management.' },
  dpf:       { t: 'Diesel Particulate Filter (DPF) Regeneration', cat: 'DIAGNOSTICS', short: 'Controlled DPF soot burn-off after confirming system health.', d: 'Once we confirm no underlying sensor faults prevent regeneration, we command a diagnostic DPF burn-off cycle to clear accumulated soot and restore engine performance.', w: 'When the DPF warning light comes on or power drops in a diesel vehicle.' },
  egr:       { t: 'EGR Valve Electronic Adaptation', cat: 'DIAGNOSTICS', short: 'Relearning valve end-stop positions after cleaning or replacement.', d: 'We run electronic EGR adaptation after cleaning or replacing the exhaust gas recirculation valve so the ECU learns its exact closed/open positions (subject to vehicle support).', w: 'After cleaning or replacing the EGR valve.' },
  tread:     { t: 'Tire Tread Depth & Wear Inspection', cat: 'BODY & PAINT', short: 'Measuring tread depth across multiple points to spot alignment wear.', d: 'We measure tread depth across inner, center, and outer grooves of all tires and check for uneven wear patterns indicating alignment or suspension issues.', w: 'Before long highway trips or when evaluating a used car.' },
  immo:      { t: 'Immobilizer Reset & Key Coding', cat: 'CODING & RESET', short: 'Key pairing & immobilizer sync (subject to vehicle & tool support).', d: 'The immobilizer pairs the car key transponder to the ECU. We perform resets or key registration after module replacement or sync faults where supported.', w: 'When the car won’t crank with the immobilizer light flashing, or after ECU/key replacement.' },
  throttle:  { t: 'Electronic Throttle Body Relearn', cat: 'CODING & RESET', short: 'Calibrating idle & closed/open throttle positions.', d: 'After cleaning or replacing the throttle body, we clear old learned values and run idle air/throttle calibration so the engine idles smoothly without stalling.', w: 'If RPM fluctuates or the engine stalls after cleaning or replacing the throttle body.' },
  brake:     { t: 'Brake System & Pad Wear Reset', cat: 'CODING & RESET', short: 'Resetting brake service counters & wear indicators.', d: 'After replacing brake pads or rotors, we reset the electronic brake wear indicator and service status—including EPB initialization on supported models.', w: 'After replacing front or rear brake pads or discs.' },
  air:       { t: 'Air Suspension Level Calibration', cat: 'CODING & RESET', short: 'Calibrating ride height sensors & reference stance.', d: 'We calibrate air suspension height sensors and program factory ride-height reference levels so the vehicle sits level and adjusts height correctly.', w: 'After replacing an air strut or height sensor, or if the vehicle leans or sits too low.' },
  afl:       { t: 'Adaptive Front Lighting (AFL) Calibration', cat: 'CODING & RESET', short: 'Calibrating steerable headlight motors & leveling sensors.', d: 'On vehicles with cornering or self-leveling headlights, we calibrate headlight actuator motors and ride-height leveling sensors for accurate beam aim.', w: 'After headlight or sensor replacement, front repair, or an AFL warning fault.' }
};

const O_EN = {
  eu: { t: 'European Cars', d: 'We inspect European vehicles: body structure, paint microns, zinc galvanization, ECU computer diagnostics, and electronic systems. Specific coding/reset support depends on model and scanner coverage—ask us about your exact model.' },
  as: { t: 'Asian Cars', d: 'Comprehensive pre-purchase and diagnostic inspection for Asian vehicles covering body, paint, zinc (+Zn), ECU systems, and vehicle electrics. Message us with your exact model.' },
  us: { t: 'American Cars', d: 'Diagnostic, electrical, and structural body inspection for American vehicles and electronic modules. Specific features depend on model and tool support—ask us about your model.' }
};

const G_EN = {
  r15: { t: '16 Advanced Reset & Coding Functions', sub: 'Choose a function to view full technical details:' },
  adv: { t: 'ABS, EGR & Advanced Systems', sub: 'Select a service to view details:' },
  all: { t: 'All Services (25 Services)', sub: 'Choose any service to view full inspection details:' }
};

const AI_EVAL_DATA_EN = {
  t: 'AI Vehicle Evaluation — M-Tech',
  en: 'Smart Engineering & Market Correlation',
  intro: 'Intelligent engineering evaluation combining structural micron & zinc (+Zn) measurements, computer diagnostics, and actual vehicle details (make, model, year, and mileage) into a clear, structured assessment so you can buy or negotiate with confidence.',
  howTitle: 'How Does the Evaluation Work?',
  howBody: 'Correlating measurements with real-world condition: we benchmark every micron reading, zinc layer result, and ECU Live Data parameter against factory specs, vehicle age, and odometer mileage—surfacing hidden issues rather than relying on raw numbers alone.',
  shiftTitle: 'Professional Shift in Used Car Inspection',
  shiftBody: 'Every detail matters before buying. That’s why M-Tech moves beyond basic visual checks—delivering realistic AI-assisted technical evaluations backed by photos, micron charts, and PDF documentation highlighting strengths and weaknesses before you close the deal.',
  waMessage: 'Hello, I would like to book a vehicle inspection with AI Evaluation at M-Tech'
};

const CAR_EN = {
  slideTitles: ['Core Services', 'More Services', 'Reset & Coding Functions', 'All Center Services'],
  titles: [
    'Comprehensive Services',
    'Additional Services',
    '16 Advanced Reset & Coding Functions',
    'All Inspection & Electrical Services'
  ],
  main6: {
    r15: '15+ Reset & Coding Functions',
    ecu: 'ECU Scan & Fault Diagnostics',
    galv: 'Body & Zinc (+Zn) Check',
    adv: 'ABS, EGR & Advanced Systems',
    parasitic: 'Battery & Alternator Test',
    tpms: 'TPMS Sensor Coding'
  },
  more6: {
    tread: 'Tire Tread Depth Check',
    act: 'Actuation Functional Tests',
    used: 'Pre-Purchase Inspection',
    endo: 'Engine Endoscope Camera',
    short: 'Short Circuit Tracing',
    sgw: 'SGW Security Unlock'
  },
  r16: {
    oil: 'Oil Light Reset',
    immo: 'Immobilizer',
    throttle: 'Throttle Relearn',
    absb: 'ABS Bleeding',
    brake: 'Brake Reset',
    dpf: 'DPF Regen',
    tpms: 'TPMS Sensors',
    steer: 'Steering Angle',
    inj: 'Injector Coding',
    gear: 'Gearbox Adapt',
    batt: 'Battery Match',
    egr: 'EGR Adaptation',
    sun: 'Sunroof Init',
    air: 'Air Suspension',
    afl: 'Adaptive Lights',
    epb: 'EPB Brake'
  },
  coreAll: {
    galv: 'Body & Zinc Check',
    used: 'Pre-Purchase Check',
    ecu: 'ECU Diagnostics',
    parasitic: 'Parasitic Draw',
    act: 'Actuation Tests',
    short: 'Harness Short Trace',
    endo: 'Endoscope Camera',
    sgw: 'SGW Unlock',
    tread: 'Tire Tread Check',
    tpms: 'TPMS Coding',
    epb: 'EPB Service Mode',
    all: 'All Services (25) ☰'
  }
};

const HOTSPOT_EN = {
  'scroll:top': 'Home',
  'scroll:zinc-check': 'Advanced Equipment & Zinc Testing',
  'scroll:used-check': 'About the Center',
  'scroll:services-carousel': 'All Services',
  'scroll:contact-info': 'Contact Us',
  'https://wa.me/201126255508': 'WhatsApp',
  'https://share.google/cJjKy1dFX8UIgLnus': 'Google Maps',
  'all': 'All Services (25)',
  'r15': '16 Advanced Reset & Coding Functions',
  'ai_eval': 'AI Vehicle Evaluation',
  'ecu': 'Advanced ECU Diagnostic Scanner',
  'endo': 'Endoscope Camera',
  'galv': 'Paint Thickness & Zinc Gauge',
  'used': 'Accurate Inspection & Trusted Service',
  'eu': 'European Cars',
  'as': 'Asian Cars',
  'us': 'American Cars'
};

function getSvcData(k) {
  if (currentLang === 'en' && S_EN[k]) {
    const e = S_EN[k];
    return { t: e.t, en: e.cat, short: e.short, d: e.d, w: e.w };
  }
  return S[k];
}

/* حقن صورة التقييم الذكي في بطاقتي البانر (ديسكتوب + موبايل) */
document.querySelectorAll('.ai-eval-img').forEach((img) => { img.src = AI_EVAL_IMG; });

/* ---------- 3) نافذة التفاصيل ---------- */
const dlg  = document.getElementById('dlg');
const dlgT = document.getElementById('dlgT');
const dlgE = document.getElementById('dlgE');
const dlgB = document.getElementById('dlgB');
const dlgA = document.getElementById('dlgA');
let prevFocus = null;

function showDlg(focusEl) {
  prevFocus = focusEl || document.activeElement;
  dlg.style.display = 'flex';
  dlg.classList.add('on');
  dlg.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  updateScrollUI();
  document.getElementById('dlgX').focus();
}

function closeDlg() {
  dlg.classList.remove('on');
  dlg.style.display = 'none';
  dlg.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  updateScrollUI();
  if (prevFocus && prevFocus.focus && prevFocus.isConnected) prevFocus.focus();
}

function openSvc(k, el) {
  if (k === 'eu' || k === 'as' || k === 'us') {
    const o = (currentLang === 'en' && O_EN[k]) ? O_EN[k] : O[k];
    dlgT.innerHTML = fmtBidi(o.t);
    dlgE.textContent = '';
    dlgE.style.display = 'none';
    dlgB.innerHTML = '<p>' + esc(o.d) + '</p>';
    const waText = currentLang === 'en'
      ? ('Hello, I have a vehicle and want to inquire about: ' + o.t)
      : ('السلام عليكم، عندي عربية وعايز استفسر عن: ' + o.t);
    dlgA.innerHTML = waBtn(waText) + closeBtn();
  } else if (k === 'ai_eval') {
    const ai = currentLang === 'en' ? AI_EVAL_DATA_EN : AI_EVAL_DATA;
    dlgT.innerHTML = fmtBidi(ai.t);
    dlgE.textContent = ai.en;
    dlgE.style.display = 'block';
    dlgB.innerHTML =
      '<p>' + esc(ai.intro) + '</p>' +
      '<h4>' + esc(ai.howTitle) + '</h4>' +
      '<p>' + esc(ai.howBody) + '</p>' +
      '<h4>' + esc(ai.shiftTitle) + '</h4>' +
      '<p>' + esc(ai.shiftBody) + '</p>';
    dlgB.innerHTML += '<a class="sample-link" href="docs/sample-report.pdf" target="_blank" rel="noopener">' + (currentLang === 'en' ? 'View a real report sample (PDF) ↗' : 'شوف نموذج تقرير فحص حقيقي (PDF) ↗') + '</a>';
    dlgA.innerHTML = waBtn(ai.waMessage) + closeBtn();
  } else if (S[k]) {
    const s = getSvcData(k);
    dlgT.innerHTML = fmtBidi(s.t);
    dlgE.textContent = s.en;
    dlgE.style.display = 'block';
    const hWhat = currentLang === 'en' ? 'What Happens During Inspection' : 'إيه اللي بيحصل في الفحص';
    const hWhen = currentLang === 'en' ? 'When You Need It' : 'إمتى تحتاجه';
    dlgB.innerHTML = '<h4>' + hWhat + '</h4><p>' + esc(s.d) + '</p><h4>' + hWhen + '</h4><p>' + esc(s.w) + '</p>';
    const waText = currentLang === 'en'
      ? ('Hello, I would like to inquire about: ' + s.t)
      : ('السلام عليكم، عايز استفسر عن خدمة: ' + s.t);
    dlgA.innerHTML = waBtn(waText) + closeBtn();
  } else { return; }
  showDlg(el);
}

function openGrp(k, el) {
  const g = G[k];
  if (!g) return;
  const gLoc = (currentLang === 'en' && G_EN[k]) ? G_EN[k] : g;
  dlgT.innerHTML = fmtBidi(gLoc.t);
  dlgE.textContent = '';
  dlgE.style.display = 'none';
  dlgB.innerHTML = '<p class="dlg-sub">' + esc(gLoc.sub) + '</p><div class="dlg-grid">' +
    g.items.map((id) => {
      const s = getSvcData(id);
      return '<button type="button" class="dlg-item" data-k="' + id + '"><b>' + fmtBidi(s.t) + '</b><small>' + esc(s.en) + '</small></button>';
    }).join('') +
    '</div>';
  const waText = currentLang === 'en'
    ? 'Hello, I would like to inquire about M-Tech inspection services'
    : 'السلام عليكم، عايز استفسر عن خدمات المركز';
  dlgA.innerHTML = waBtn(waText) + closeBtn();
  showDlg(el);
}

function openPhoneModal(el) {
  if (currentLang === 'en') {
    dlgT.textContent = 'Call M-Tech Cars Egypt';
    dlgE.textContent = PHONE_NUM;
    dlgE.style.display = 'block';
    dlgB.innerHTML = '<p>For quick booking or pre-purchase inspection inquiries, call our center directly or message us on WhatsApp.</p>';
    dlgA.innerHTML =
      '<a class="btn red lg" href="tel:+201126255508">Call Now: ' + PHONE_NUM + '</a>' +
      '<button type="button" class="btn line" id="copyPhoneBtn">Copy Number</button>' +
      waBtn('Hello, I would like to book an inspection appointment') + closeBtn();
  } else {
    dlgT.textContent = 'اتصال بمركز M-Tech سيارات مصر';
    dlgE.textContent = PHONE_NUM;
    dlgE.style.display = 'block';
    dlgB.innerHTML = '<p>للحجز السريع أو الاستفسار عن فحص قبل الشراء، اتصل مباشرة على رقم المركز أو ابعت رسالة واتساب.</p>';
    dlgA.innerHTML =
      '<a class="btn red lg" href="tel:+201126255508">فتح الاتصال: ' + PHONE_NUM + '</a>' +
      '<button type="button" class="btn line" id="copyPhoneBtn">نسخ الرقم</button>' +
      waBtn('السلام عليكم، عايز أحجز موعد للفحص') + closeBtn();
  }
  showDlg(el);
}

/* نقرات داخل النافذة: الخلفية / × / رجوع / نسخ الرقم / عنصر خدمة */
dlg.addEventListener('click', (e) => {
  if (e.target === dlg || e.target.id === 'dlgX' || e.target.id === 'dlgC') { closeDlg(); return; }
  if (e.target.id === 'copyPhoneBtn') {
    if (navigator.clipboard) navigator.clipboard.writeText(PHONE_NUM).catch(() => {});
    e.target.textContent = currentLang === 'en' ? 'Number Copied ✓' : 'تم نسخ الرقم ✓';
    return;
  }
  const b = e.target.closest('.dlg-item');
  if (b) openSvc(b.dataset.k, b);
});

/* لوحة المفاتيح: Escape للإغلاق + Tab محصور داخل النافذة */
document.addEventListener('keydown', (e) => {
  if (!dlg.classList.contains('on')) return;
  if (e.key === 'Escape') { closeDlg(); return; }
  if (e.key !== 'Tab') return;
  const focusable = [...dlg.querySelectorAll('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])')]
    .filter((el) => el.getClientRects().length > 0);
  if (!focusable.length) { e.preventDefault(); return; }
  const first = focusable[0], last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

/* ---------- 4) نقاط البانر التفاعلية ---------- */
function hotspotLabel(k, lbl) {
  if (currentLang === 'en') {
    if (HOTSPOT_EN[k]) return HOTSPOT_EN[k];
    if (S_EN[k]) return S_EN[k].t;
    if (O_EN[k]) return O_EN[k].t;
    if (G_EN[k]) return G_EN[k].t;
    if (lbl === 'واتساب') return 'WhatsApp';
    if (lbl === 'الخريطة') return 'Google Maps';
    if (lbl) return lbl;
    return k;
  }
  if (lbl) return lbl;
  if (k === 'ai_eval') return 'تقييم السيارة بالذكاء الاصطناعي';
  if (k === 'all') return 'كل الخدمات';
  if (S[k]) return S[k].t;
  if (O[k]) return O[k].t;
  if (G[k]) return G[k].t;
  return k;
}

function renderHotspots() {
  document.querySelectorAll('.hs').forEach((box) => {
    const W = +box.dataset.w, Hgt = +box.dataset.h, list = H[box.dataset.k] || [];
    box.innerHTML = list.map((arr) => {
      const x1 = arr[0], y1 = arr[1], x2 = arr[2], y2 = arr[3], k = arr[4], customLbl = arr[5];
      const lbl = esc(hotspotLabel(k, customLbl));
      const st = 'left:' + (x1 / W * 100) + '%;top:' + (y1 / Hgt * 100) + '%;width:' + ((x2 - x1) / W * 100) + '%;height:' + ((y2 - y1) / Hgt * 100) + '%';
      if (k.indexOf('http') === 0) {
        return '<a class="hp" href="' + k + '" target="_blank" rel="noopener noreferrer" aria-label="' + lbl + '" title="' + lbl + '" style="' + st + '"></a>';
      }
      return '<button type="button" class="hp" data-k="' + esc(k) + '" aria-label="' + lbl + '" title="' + lbl + '" style="' + st + '"></button>';
    }).join('');
  });
}
renderHotspots();

/* ---------- 5) الكاروسيل الدائري للموبايل (4 شرائح + نسخ للطرفين) ---------- */
const car = document.getElementById('car');
const dotsBox = document.getElementById('dots');
const slideTitles = ['الخدمات الأساسية', 'باقي خدماتنا', 'وظائف الريست والبرمجة', 'جميع خدمات المركز'];
const TOTAL_SLIDES = 4;
let activeSlide = 0;
let isJumping = false;
let settleTimer = null;

function buildSlideHtml(idx, isClone) {
  const ariaHidden = isClone ? ' aria-hidden="true"' : '';
  const tabAttr = isClone ? ' tabindex="-1"' : '';
  const bars = '<span class="ttl-bars" aria-hidden="true"><i></i><i></i><i></i></span>';
  const en = currentLang === 'en';
  if (idx === 0) {
    return '<div class="sl"' + ariaHidden + '><div class="frm"></div><div class="ttl">' + bars + '<span>' + (en ? CAR_EN.titles[0] : 'خدماتنا الشاملة') + '</span>' + bars + '</div><div class="g6">' +
      CARDS_MAIN6.map((c) => '<button type="button" class="cd"' + tabAttr + ' data-k="' + c.k + '"><img class="animated-icon" src="' + c.img + '" alt="" decoding="async" loading="eager"><span>' + esc(en ? (CAR_EN.main6[c.k] || c.lbl) : c.lbl) + '</span></button>').join('') +
      '</div></div>';
  }
  if (idx === 1) {
    return '<div class="sl"' + ariaHidden + '><div class="frm"></div><div class="ttl">' + bars + '<span>' + (en ? CAR_EN.titles[1] : 'باقي خدماتنا') + '</span>' + bars + '</div><div class="g6">' +
      CARDS6.map((c) => '<button type="button" class="cd"' + tabAttr + ' data-k="' + c.k + '"><img src="' + c.img + '" alt="" decoding="async" loading="eager"><span>' + esc(en ? (CAR_EN.more6[c.k] || c.lbl) : c.lbl) + '</span></button>').join('') +
      '</div></div>';
  }
  if (idx === 2) {
    return '<div class="sl"' + ariaHidden + '><div class="frm"></div><div class="ttl">' + bars + '<span>' + (en ? CAR_EN.titles[2] : '16 وظيفة ريست وبرمجة متقدمة') + '</span>' + bars + '</div><div class="g16">' +
      R16.map((f) => '<button type="button" class="ch"' + tabAttr + ' data-k="' + f[0] + '">' + esc(en ? (CAR_EN.r16[f[0]] || f[1]) : f[1]) + '</button>').join('') +
      '</div></div>';
  }
  return '<div class="sl"' + ariaHidden + '><div class="frm"></div><div class="ttl">' + bars + '<span>' + (en ? CAR_EN.titles[3] : 'كل خدمات الفحص والكهرباء') + '</span>' + bars + '</div><div class="g12">' +
    CORE_ALL.map((f) => '<button type="button" class="ch"' + tabAttr + ' data-k="' + f[0] + '">' + esc(en ? (CAR_EN.coreAll[f[0]] || f[1]) : f[1]) + '</button>').join('') +
    '</div></div>';
}

/* [نسخة الشريحة الأخيرة] + الشرائح الأربع + [نسخة الشريحة الأولى] */
let dots = [];
function rebuildMobileCarousel() {
  car.innerHTML = buildSlideHtml(3, true) + buildSlideHtml(0, false) + buildSlideHtml(1, false) + buildSlideHtml(2, false) + buildSlideHtml(3, false) + buildSlideHtml(0, true);
  const titles = currentLang === 'en' ? CAR_EN.slideTitles : slideTitles;
  dotsBox.innerHTML = titles.map((t, i) =>
    '<button type="button" role="tab" aria-label="' + esc(t) + '"' + (i === activeSlide ? ' class="on" aria-selected="true"' : ' aria-selected="false"') + '></button>').join('');
  dots = [...dotsBox.querySelectorAll('button')];
  dots.forEach((b, i) => b.addEventListener('click', () => goCarSlide(i)));
}
rebuildMobileCarousel();

function updateDots(n) {
  if (activeSlide === n) return;
  activeSlide = n;
  dots.forEach((b, i) => { b.classList.toggle('on', i === n); b.setAttribute('aria-selected', i === n ? 'true' : 'false'); });
}

/* قفزة فورية بين النسخ (بتعطل الـ snap لحظة القفزة) */
function jumpCarTrack(trackIdx) {
  const w = car.clientWidth;
  if (!w) return;
  const slotEl = car.children[trackIdx];
  isJumping = true;
  car.style.scrollSnapType = 'none';
  car.style.scrollBehavior = 'auto';
  car.scrollLeft = slotEl ? slotEl.offsetLeft : trackIdx * w;
  void car.offsetWidth;
  requestAnimationFrame(() => {
    car.style.scrollSnapType = '';
    car.style.scrollBehavior = '';
    isJumping = false;
  });
}

let isCarPointerDown = false;
function recenterCarIfIdle() {
  if (isJumping || isCarPointerDown) return;
  const w = car.clientWidth;
  if (!w) return;
  const t = Math.round(car.scrollLeft / w);
  if (t <= 0) { jumpCarTrack(TOTAL_SLIDES); updateDots(TOTAL_SLIDES - 1); }
  else if (t >= TOTAL_SLIDES + 1) { jumpCarTrack(1); updateDots(0); }
}

function goCarSlide(idx) {
  const w = car.clientWidth;
  if (!w) return;
  let trackSlot = idx + 1, dotIdx = idx;
  if (idx < 0) { dotIdx = TOTAL_SLIDES - 1; trackSlot = 0; }
  else if (idx >= TOTAL_SLIDES) { dotIdx = 0; trackSlot = TOTAL_SLIDES + 1; }
  updateDots(dotIdx);
  const slotEl = car.children[trackSlot];
  car.scrollTo({ left: slotEl ? slotEl.offsetLeft : trackSlot * w, behavior: 'smooth' });
}

car.addEventListener('pointerdown', () => { isCarPointerDown = true; }, { passive: true });
car.addEventListener('pointerup', () => { isCarPointerDown = false; clearTimeout(settleTimer); settleTimer = setTimeout(recenterCarIfIdle, 260); }, { passive: true });
car.addEventListener('pointercancel', () => { isCarPointerDown = false; }, { passive: true });
car.addEventListener('touchstart', () => { isCarPointerDown = true; }, { passive: true });
car.addEventListener('touchend', () => { isCarPointerDown = false; clearTimeout(settleTimer); settleTimer = setTimeout(recenterCarIfIdle, 260); }, { passive: true });
car.addEventListener('touchcancel', () => { isCarPointerDown = false; }, { passive: true });
car.addEventListener('scrollend', () => { clearTimeout(settleTimer); recenterCarIfIdle(); }, { passive: true });
car.addEventListener('scroll', () => {
  if (isJumping) return;
  const w = car.clientWidth;
  if (!w) return;
  const raw = Math.round(car.scrollLeft / w);
  const mapped = ((raw - 1) % TOTAL_SLIDES + TOTAL_SLIDES) % TOTAL_SLIDES;
  updateDots(mapped);
  clearTimeout(settleTimer);
  settleTimer = setTimeout(recenterCarIfIdle, 260);
}, { passive: true });

document.getElementById('carPrev').addEventListener('click', () => goCarSlide(activeSlide - 1));
document.getElementById('carNext').addEventListener('click', () => goCarSlide(activeSlide + 1));
window.addEventListener('resize', () => jumpCarTrack(activeSlide + 1));
jumpCarTrack(1);

/* ---------- 6) شريط الـ 25 خدمة الدائري + الشبكة الكاملة ---------- */
const allKeys = Object.keys(S);
const svcTrack = document.getElementById('svcTrack');
const svcGrid = document.getElementById('svcGrid');
const svcCount = document.getElementById('svcCount');
const svcWrap = document.getElementById('svcCarouselWrap');
const toggleSvcBtn = document.getElementById('toggleSvcView');

/* ثلاث نسخ من الـ 25 للتنقل الدائري اللانهائي */
const tripleKeys = [...allKeys, ...allKeys, ...allKeys];
svcTrack.innerHTML = tripleKeys.map((k, idx) => {
  const s = S[k], num = (idx % allKeys.length) + 1;
  return '<button type="button" class="svc-card" data-k="' + k + '"><div class="svc-card-top"><span class="svc-card-num-wrap"><span class="svc-live-dot" aria-hidden="true"></span><span class="svc-card-num tabular-nums">' + (num < 10 ? '0' + num : num) + '</span></span><span class="svc-card-en">' + esc(s.en) + '</span></div>' + svcIcon(k, idx) + '<b>' + fmtBidi(s.t) + '</b><span class="sdesc">' + esc(s.short) + '</span></button>';
}).join('');

svcGrid.innerHTML = allKeys.map((k, i) => {
  const s = S[k];
  return '<li><button type="button" class="svc-grid-btn" data-k="' + k + '"><b>' + svcIconSm(k, i) + fmtBidi(s.t) + '</b><small>' + esc(s.en) + '</small><span>' + esc(s.short) + '</span></button></li>';
}).join('');

let svcAdjust = false;
let isSvcPointerDown = false;
let svcSettleTimer = null;
let lastSvcPos = 1;

/* عرض المجموعة الواحدة (25 كارت) بالقياس الفعلي */
function getSvcPeriod() {
  const first = svcTrack.children[0], secondFirst = svcTrack.children[allKeys.length];
  if (first && secondFirst) {
    const p = secondFirst.offsetLeft - first.offsetLeft;
    if (p > 0) return p;
  }
  return svcTrack.scrollWidth / 3;
}

function getSvcCenteredLeft(el) {
  if (!el) return 0;
  return el.offsetLeft - (svcTrack.clientWidth - el.offsetWidth) / 2;
}

function getCenteredSvcIdx() {
  const first = svcTrack.children[0];
  const stride = getSvcPeriod() / allKeys.length;
  if (!first || stride <= 0) return allKeys.length;
  const centerX = svcTrack.scrollLeft + svcTrack.clientWidth / 2;
  const firstCenter = first.offsetLeft + first.offsetWidth / 2;
  return Math.max(0, Math.min(svcTrack.children.length - 1, Math.round((centerX - firstCenter) / stride)));
}

function setSvcScrollInstant(targetLeft) {
  svcAdjust = true;
  svcTrack.style.scrollSnapType = 'none';
  svcTrack.style.scrollBehavior = 'auto';
  svcTrack.scrollLeft = targetLeft;
  void svcTrack.offsetWidth;
  requestAnimationFrame(() => {
    svcTrack.style.scrollSnapType = '';
    svcTrack.style.scrollBehavior = '';
    svcAdjust = false;
  });
}

/* إعادة التمركز على بداية المجموعة الوسطى */
function recenterSvc() {
  if (svcWrap.style.display === 'none') return;
  const secondFirst = svcTrack.children[allKeys.length];
  const oneSet = getSvcPeriod();
  if (!oneSet) return;
  setSvcScrollInstant(secondFirst ? getSvcCenteredLeft(secondFirst) : oneSet);
  if (lastSvcPos !== 1) { lastSvcPos = 1; svcCount.textContent = '1 / ' + allKeys.length; }
}

function normalizeSvcLoop() {
  if (svcAdjust || isSvcPointerDown || svcWrap.style.display === 'none') return;
  const oneSet = getSvcPeriod();
  if (!oneSet) return;
  const x = svcTrack.scrollLeft;
  if (x < oneSet * 0.25) setSvcScrollInstant(x + oneSet);
  else if (x >= oneSet * 1.75) setSvcScrollInstant(x - oneSet);
}

svcTrack.addEventListener('pointerdown', () => { isSvcPointerDown = true; }, { passive: true });
svcTrack.addEventListener('pointerup', () => { isSvcPointerDown = false; clearTimeout(svcSettleTimer); svcSettleTimer = setTimeout(normalizeSvcLoop, 240); }, { passive: true });
svcTrack.addEventListener('pointercancel', () => { isSvcPointerDown = false; }, { passive: true });
svcTrack.addEventListener('touchstart', () => { isSvcPointerDown = true; }, { passive: true });
svcTrack.addEventListener('touchend', () => { isSvcPointerDown = false; clearTimeout(svcSettleTimer); svcSettleTimer = setTimeout(normalizeSvcLoop, 240); }, { passive: true });
svcTrack.addEventListener('touchcancel', () => { isSvcPointerDown = false; }, { passive: true });
svcTrack.addEventListener('scrollend', () => { clearTimeout(svcSettleTimer); normalizeSvcLoop(); }, { passive: true });
svcTrack.addEventListener('scroll', () => {
  if (svcAdjust) return;
  const oneSet = getSvcPeriod();
  if (!oneSet) return;
  const x = svcTrack.scrollLeft;
  if (x < oneSet * 0.08) {
    setSvcScrollInstant(x + oneSet);
  } else if (x >= oneSet * 1.92) {
    setSvcScrollInstant(x - oneSet);
  }
  /* عدّاد الخدمة الظاهر في المنتصف */
  const first = svcTrack.children[0];
  const cw = oneSet / allKeys.length;
  if (first && cw > 0) {
    const centerX = svcTrack.scrollLeft + svcTrack.clientWidth / 2;
    const firstCenter = first.offsetLeft + first.offsetWidth / 2;
    const rel = centerX - firstCenter;
    const nextPos = (Math.round((((rel % oneSet) + oneSet) % oneSet) / cw) % allKeys.length) + 1;
    if (nextPos !== lastSvcPos) { lastSvcPos = nextPos; svcCount.textContent = nextPos + ' / ' + allKeys.length; }
  }
  clearTimeout(svcSettleTimer);
  svcSettleTimer = setTimeout(normalizeSvcLoop, 240);
}, { passive: true });

function stepSvc(dir) {
  const target = svcTrack.children[getCenteredSvcIdx() + dir];
  if (!target) return;
  svcTrack.scrollTo({ left: getSvcCenteredLeft(target), behavior: 'smooth' });
}
document.getElementById('svcNext').addEventListener('click', () => { svcPauseAuto(3000); stepSvc(1); });
document.getElementById('svcPrev').addEventListener('click', () => { svcPauseAuto(3000); stepSvc(-1); });
document.getElementById('openAllSvcModal').addEventListener('click', (e) => openGrp('all', e.currentTarget));
document.getElementById('desktopAlign').addEventListener('click', (e) => openGrp('all', e.currentTarget));

/* التبديل بين السكرول الدائري والشبكة الكاملة */
let showingGrid = false;
function updateToggleSvcBtnText() {
  if (currentLang === 'en') {
    toggleSvcBtn.textContent = showingGrid ? 'Back to Carousel' : 'Show Full List (25)';
  } else {
    toggleSvcBtn.textContent = showingGrid ? 'رجوع للسكرول الدائري' : 'عرض القائمة كاملة (25)';
  }
}
toggleSvcBtn.addEventListener('click', () => {
  showingGrid = !showingGrid;
  svcWrap.style.display = showingGrid ? 'none' : 'block';
  svcGrid.style.display = showingGrid ? 'grid' : 'none';
  updateToggleSvcBtnText();
  if(showingGrid){ svcStopAuto(); }
  else { requestAnimationFrame(()=>{ recenterSvc(); if(svcAutoInView) svcStartAuto(); }); }
});

/* ===== التقليب الأوتوماتيكي للـ 25 خدمة: حركة كل ثانية بمسار لا نهائي عند نزول العميل للقسم ===== */
const svcSectionEl = document.getElementById('services-carousel');
let svcAutoTimer = null;
let svcAutoInView = false;
let svcAutoPausedUntil = 0;
let svcAutoResumeTimer = null;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function svcStartAuto(){
  if(prefersReducedMotion || showingGrid || svcAutoTimer || !svcAutoInView) return;
  if(Date.now() < svcAutoPausedUntil) return;
  svcAutoTimer = setInterval(()=>{
    if(document.hidden || svcAdjust || isSvcPointerDown || showingGrid) return;
    stepSvc(1);
  }, 3000);
}
function svcStopAuto(){ if(svcAutoTimer){ clearInterval(svcAutoTimer); svcAutoTimer=null; } }
function svcPauseAuto(ms){
  svcStopAuto();
  svcAutoPausedUntil = Date.now() + (ms||2800);
  clearTimeout(svcAutoResumeTimer);
  svcAutoResumeTimer = setTimeout(()=>{ if(svcAutoInView && !showingGrid) svcStartAuto(); }, ms||2800);
}
if(svcSectionEl && 'IntersectionObserver' in window){
  const svcAutoObs = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      svcAutoInView = entry.isIntersecting && entry.intersectionRatio >= 0.18;
      if(svcAutoInView) svcStartAuto(); else svcStopAuto();
    });
  }, {threshold:[0,0.18,0.35,0.55]});
  svcAutoObs.observe(svcSectionEl);
}
svcTrack.addEventListener('mouseenter', ()=> svcStopAuto());
svcTrack.addEventListener('mouseleave', ()=>{
  if(svcAutoInView && !showingGrid) { clearTimeout(svcAutoResumeTimer); svcAutoResumeTimer = setTimeout(()=> svcStartAuto(), 900); }
});
svcTrack.addEventListener('pointerdown', ()=> svcStopAuto(), {passive:true});
svcTrack.addEventListener('touchstart', ()=> svcStopAuto(), {passive:true});
svcTrack.addEventListener('focusin', ()=> svcStopAuto());
document.addEventListener('visibilitychange', ()=>{
  if(document.hidden) svcStopAuto();
  else if(svcAutoInView && !showingGrid) svcStartAuto();
});
if(window.matchMedia){
  const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
  mql.addEventListener?.('change', e=>{ if(e.matches) svcStopAuto(); else if(svcAutoInView) svcStartAuto(); });
}

window.addEventListener('resize', recenterSvc);
requestAnimationFrame(recenterSvc);

/* ---------- 7) النقر المفوَّض لكل الكروت والنقاط والأزرار ---------- */
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-k]:not(.hs)');
  if (!el || el.closest('.dlg')) return;
  if (el.tagName === 'A') e.preventDefault();
  const k = el.dataset.k;
  if (!k) return;
  if (k.indexOf('scroll:') === 0) {
    const targetId = k.slice(7);
    if (targetId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const target = document.getElementById(targetId);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
    return;
  }
  if (k === 'all' || k === 'r15' || k === 'adv') openGrp(k, el);
  else openSvc(k, el);
});

/* ---------- 8) زر الهاتف: اتصال مباشر على الموبايل / نافذة على الكمبيوتر ---------- */
['topCall', 'infoCall'].forEach((id) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('click', (e) => {
    const isIframe = window.self !== window.top;
    const isMob = !isIframe && (/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || navigator.maxTouchPoints > 0);
    if (isMob) return;
    e.preventDefault();
    openPhoneModal(el);
  });
});

/* ---------- 9) زر العودة للأعلى + شعار العلامة + شريط الحجز + التقدم (حلقة scroll واحدة خفيفة) ---------- */
const homeFabDesk = document.getElementById('homeFabDesk');
const readProgress = document.getElementById('readProgress');
const bookingBar = document.getElementById('bookingBar');
let bookingShown = false;
let topShown = false;
let scrollTicking = false;

function syncBookingBarHeight() {
  if (!bookingBar) return;
  const h = bookingBar.offsetHeight;
  if (h > 0) {
    document.documentElement.style.setProperty('--booking-bar-h', h + 'px');
  }
}

function updateScrollUI() {
  const y = window.scrollY;
  const h = document.documentElement;
  const max = h.scrollHeight - h.clientHeight;
  if (readProgress) {
    const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    readProgress.style.transform = 'scaleX(' + p + ')';
  }
  const showTop = y > 360;
  if (homeFabDesk && showTop !== topShown) {
    topShown = showTop;
    homeFabDesk.style.display = showTop ? 'inline-flex' : 'none';
  }
  const modalOpen = document.body.classList.contains('modal-open');
  const showBooking = !modalOpen && y > 320 && y < (max - 120);
  if (bookingBar && showBooking !== bookingShown) {
    bookingShown = showBooking;
    bookingBar.classList.toggle('show', showBooking);
    document.body.classList.toggle('booking-visible', showBooking);
    if (showBooking) requestAnimationFrame(syncBookingBarHeight);
  }
}

window.addEventListener('scroll', () => {
  if (!scrollTicking) {
    scrollTicking = true;
    requestAnimationFrame(() => {
      updateScrollUI();
      scrollTicking = false;
    });
  }
}, { passive: true });

window.addEventListener('resize', () => {
  syncBookingBarHeight();
  updateScrollUI();
}, { passive: true });

if (bookingBar && 'ResizeObserver' in window) {
  new ResizeObserver(syncBookingBarHeight).observe(bookingBar);
}
syncBookingBarHeight();
updateScrollUI();

function goHome() {
  if (dlg.classList.contains('on')) closeDlg();
  if (typeof closeVideoModal === 'function' && videoModal.classList.contains('on')) closeVideoModal();
  goCarSlide(0);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
if (homeFabDesk) homeFabDesk.addEventListener('click', goHome);
document.getElementById('brandLink').addEventListener('click', (e) => { e.preventDefault(); goHome(); });

/* ===== Enhancements JS: search/filter, zinc layers, FAQ, copy, video lightbox, lang, keyboard ===== */
// 2) فلترة وبحث الـ 25 خدمة (مع الحفاظ على الأوتو والمسار اللانهائي)
const svcSearch = document.getElementById('svcSearch');
const filterChips = document.querySelectorAll('.filter-chips button');
const filterMeta = document.getElementById('filterMeta');
let activeFilter = 'all';
let searchQ = '';
let currentSvcKeys = [...allKeys];
const catMap = {galv:'body',used:'body',tread:'body',endo:'body', parasitic:'electric',short:'electric',batt:'electric',sgw:'electric', ecu:'diag',act:'diag',absb:'diag',egr:'diag',dpf:'diag', oil:'prog',gear:'prog',inj:'prog',epb:'prog',immo:'prog',throttle:'prog',brake:'prog',air:'prog',afl:'prog',sun:'prog',tpms:'prog',steer:'prog'};
function rebuildSvcTrack(keys){
  currentSvcKeys = keys;
  const triple = [...keys, ...keys, ...keys];
  svcTrack.innerHTML = triple.map((k, idx)=>{
    const s = getSvcData(k), num=(idx % keys.length)+1;
    return '<button type="button" class="svc-card" data-k="'+k+'"><div class="svc-card-top"><span class="svc-card-num-wrap"><span class="svc-live-dot" aria-hidden="true"></span><span class="svc-card-num tabular-nums">'+(num<10?'0'+num:num)+'</span></span><span class="svc-card-en">'+esc(s.en)+'</span></div>'+svcIcon(k, idx)+'<b>'+fmtBidi(s.t)+'</b><span class="sdesc">'+esc(s.short)+'</span></button>';
  }).join('');
  svcGrid.innerHTML = keys.map((k,i)=>{
    const s = getSvcData(k);
    return '<li><button type="button" class="svc-grid-btn" data-k="'+k+'"><b>'+svcIconSm(k,i)+fmtBidi(s.t)+'</b><small>'+esc(s.en)+'</small><span>'+esc(s.short)+'</span></button></li>';
  }).join('');
  if(keys.length===0){
    svcTrack.innerHTML = '<div style="padding:18px;color:var(--mu);font-weight:700">' + (currentLang === 'en' ? 'No results found — try another keyword or category.' : 'لا توجد نتائج — جرّب كلمة أخرى أو اختر فئة مختلفة.') + '</div>';
    if(filterMeta) filterMeta.textContent = currentLang === 'en' ? '0 results' : '0 نتيجة';
    svcCount.textContent='0 / 0';
    svcStopAuto();
  } else {
    if(filterMeta) filterMeta.textContent = currentLang === 'en' ? (keys.length === 1 ? '1 service' : keys.length + ' services') : (keys.length + ' خدمة');
    requestAnimationFrame(()=>{ recenterSvc(); if(svcAutoInView && !showingGrid) svcStartAuto(); });
  }
}
const _origGetSvcPeriod = getSvcPeriod;
getSvcPeriod = function(){
  const len = currentSvcKeys.length || allKeys.length;
  const first = svcTrack.children[0], secondFirst = svcTrack.children[len];
  if(first && secondFirst){ const p=secondFirst.offsetLeft - first.offsetLeft; if(p>0) return p; }
  return svcTrack.scrollWidth / 3 || _origGetSvcPeriod();
};
function applyFilter(){
  const q = searchQ.trim().toLowerCase();
  const keys = allKeys.filter(k=>{
    const catOk = activeFilter==='all' || catMap[k]===activeFilter;
    if(!catOk) return false;
    if(!q) return true;
    const s = S[k], e = S_EN[k];
    const hay = (s.t+' '+s.en+' '+s.short+' '+s.d+' '+(e ? (e.t+' '+e.short+' '+e.d) : '')).toLowerCase();
    return hay.includes(q);
  });
  rebuildSvcTrack(keys);
}
if(svcSearch){
  svcSearch.addEventListener('input', e=>{ searchQ=e.target.value; applyFilter(); });
  svcSearch.addEventListener('keydown', e=>{ if(e.key==='Escape'){ e.target.value=''; searchQ=''; applyFilter(); } });
}
filterChips.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    filterChips.forEach(b=>b.classList.remove('on'));
    btn.classList.add('on');
    activeFilter = btn.dataset.filter;
    applyFilter();
  });
});

// 3) تفاعل طبقات الزنك
const layers = document.querySelectorAll('.layers > div');
layers.forEach(l=>{
  l.tabIndex=0;
  l.setAttribute('role','button');
  l.setAttribute('aria-label', l.textContent.trim());
  l.addEventListener('mouseenter', ()=>{ layers.forEach(x=>x.classList.remove('l-active')); l.classList.add('l-active'); });
  l.addEventListener('mouseleave', ()=> l.classList.remove('l-active'));
  l.addEventListener('focus', ()=>{ layers.forEach(x=>x.classList.remove('l-active')); l.classList.add('l-active'); });
  l.addEventListener('blur', ()=> l.classList.remove('l-active'));
  l.addEventListener('click', ()=>{
    const map={l1:1, l2:1, l3:1, l4:1};
    const cls=[...l.classList].find(c=>c.startsWith('l'));
    if(map[cls]) openGrp('all', l);
  });
});

// 5) FAQ أكورديون
document.querySelectorAll('.faq-item').forEach(item=>{
  const btn=item.querySelector('.faq-q');
  btn.addEventListener('click', ()=>{
    const open=item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i=>{ i.classList.remove('open'); i.querySelector('.faq-q').setAttribute('aria-expanded','false'); });
    if(!open){ item.classList.add('open'); btn.setAttribute('aria-expanded','true'); }
  });
});

// 6) نسخ العنوان
const copyAddrBtn=document.getElementById('copyAddrBtn');
if(copyAddrBtn){
  copyAddrBtn.addEventListener('click', ()=>{
    const addr = currentLang === 'en'
      ? 'El-Mahalla El-Kubra, El-Bahr St., in front of Khan El-Khalili Mall, next to El-Quds Hospital.'
      : 'المحلة الكبرى، شارع البحر، أمام مول خان الخليلي، بجوار مستشفى القدس.';
    navigator.clipboard?.writeText(addr).then(()=>{
      copyAddrBtn.textContent = currentLang === 'en' ? 'Copied ✓' : 'تم النسخ ✓';
      setTimeout(()=>{ copyAddrBtn.textContent = currentLang === 'en' ? 'Copy Address' : 'نسخ العنوان'; }, 1400);
    }).catch(()=>{
      copyAddrBtn.textContent = currentLang === 'en' ? 'Copy Manually' : 'انسخ يدوياً';
    });
  });
}

// 7) عارض الفيديو المنبثق الاحترافي (تحميل عند الطلب + تشغيل سريع + التنقل بين الفيديوهات + حماية ضد الأخطاء)
const VIDEO_ITEMS = [{"badge":"LIVE DATA","accent":"var(--emerald)","dur":"0:20","src":"media/live-data.mp4","titleHtml":"قراءة البيانات الحية <bdi dir=\"ltr\" style=\"color:var(--cyan)\">Live Data</bdi>","desc":"تشخيص لحظي للموتور والفتيس والحساسات — بنشوف الأرقام وهي شغالة، مش مجرد كود عطل محفوظ.","tagsHtml":"<span>فحص كمبيوتر</span><span>حساسات لحظية</span><span>بدون تخمين</span>","enTitleHtml":"Real-Time <bdi dir=\"ltr\" style=\"color:var(--cyan)\">Live Data</bdi> Diagnostics","enDesc":"Real-time monitoring of engine, gearbox, and sensors — we inspect live operating parameters, not just stored fault codes.","enTagsHtml":"<span>ECU Scan</span><span>Live Sensors</span><span>No Guessing</span>"},{"badge":"+Zn vs MICRON","accent":"var(--cyan)","dur":"0:22","src":"media/paint-zinc.mp4","titleHtml":"جهاز الدهان vs جهاز الزنك","desc":"ليه قياس الميكرون لوحده مش كفاية؟ جهاز الزنك بيكشف الصنفرة واللحام وتغيير الصاج حتى لو الدهان مظبوط.","tagsHtml":"<span>ميكرون</span><span>جلفنة +Zn</span><span>كشف لحام</span>","enTitleHtml":"Paint Gauge vs. Zinc (+Zn) Tester","enDesc":"Why micron readings alone aren’t enough: the zinc (+Zn) tester detects sanding, welding, and panel replacement even over flawless paint.","enTagsHtml":"<span>Micron Gauge</span><span>Zinc +Zn</span><span>Weld Detection</span>"},{"badge":"AI REPORT","accent":"#a78bfa","dur":"0:43","src":"media/ai-report.mp4","titleHtml":"التقرير المدعوم بالـ AI","desc":"تقريرك PDF بالصور والقياسات + تقييم ذكي يربط حالة العربية بعمرها وممشاها ويساعدك تتفاوض على السعر.","tagsHtml":"<span>PDF موثق</span><span>صور فحص</span><span>تقييم AI</span>","enTitleHtml":"AI-Powered Inspection Report","enDesc":"Illustrated PDF report with full measurements + smart AI evaluation correlating condition, age, and mileage to strengthen price negotiation.","enTagsHtml":"<span>Verified PDF</span><span>Inspection Photos</span><span>AI Evaluation</span>"},{"badge":"TPMS","accent":"#f59e0b","dur":"0:49","src":"media/tpms.mp4","titleHtml":"برمجة حساسات الإطارات <bdi dir=\"ltr\" style=\"color:var(--cyan)\">TPMS</bdi>","desc":"تكويـد وبرمجة حساسات ضغط الكاوتش وربطها بكنترول العربية — لمبة التحذير تطفي وترجع تقرأ الضغط مظبوط.","tagsHtml":"<span>تكويـد TPMS</span><span>إطفاء لمبة</span><span>معايرة ضغط</span>","enTitleHtml":"Tire Pressure Sensor Coding <bdi dir=\"ltr\" style=\"color:var(--cyan)\">TPMS</bdi>","enDesc":"Full TPMS sensor coding and ECU pairing — clears dashboard warning lights and restores accurate live tire pressure readings.","enTagsHtml":"<span>TPMS Coding</span><span>Warning Reset</span><span>Pressure Calibration</span>"},{"badge":"BATTERY","accent":"#ef4444","dur":"0:28","src":"media/battery-drain.mp4","titleHtml":"فحص سحب البطارية","desc":"بنقيس التيار المسحوب والعربية مقفولة — نحدد لو فيه دائرة بتسحب البطارية وتفضيها وانت راكن.","tagsHtml":"<span>قياس أمبير</span><span>تهريب كهرباء</span><span>تشخيص دقيق</span>","enTitleHtml":"Parasitic Battery Drain Test","enDesc":"Measuring standby current draw while the car is locked — pinpointing any circuit draining your battery overnight.","enTagsHtml":"<span>Ampere Draw</span><span>Electrical Leak</span><span>Pinpoint Diagnosis</span>"}];
const videoModal = document.getElementById('videoModal');
const vmVideo = document.getElementById('vmVideo');
const vmBadge = document.getElementById('vmBadge');
const vmTitle = document.getElementById('vmTitle');
const vmDesc = document.getElementById('vmDesc');
const vmTags = document.getElementById('vmTags');
const vmStatus = document.getElementById('vmStatus');
const vmStatusText = document.getElementById('vmStatusText');
const vmFallback = document.getElementById('vmFallback');
const vmRetry = document.getElementById('vmRetry');
const vmPrev = document.getElementById('vmPrev');
const vmNext = document.getElementById('vmNext');
const vmCounter = document.getElementById('vmCounter');
const vmWaBtn = document.getElementById('vmWaBtn');
const vmClose = document.getElementById('vmClose');
document.querySelectorAll('.v-card[data-vid-idx]').forEach((card, i) => {
  const fg = card.querySelector('.v-thumb-fg');
  const bg = card.querySelector('.v-thumb-bg');
  if (fg && bg) bg.src = fg.src;
  if (VIDEO_ITEMS[i] && fg) VIDEO_ITEMS[i].poster = fg.src;
});
let activeVideoIdx = 0;
let prevVideoFocus = null;

function loadVideoAtIndex(idx, shouldPlay) {
  activeVideoIdx = ((idx % VIDEO_ITEMS.length) + VIDEO_ITEMS.length) % VIDEO_ITEMS.length;
  const item = VIDEO_ITEMS[activeVideoIdx];
  const isEn = currentLang === 'en';
  vmBadge.textContent = item.badge + ' · ' + item.dur;
  vmBadge.style.color = item.accent;
  vmTitle.innerHTML = isEn ? item.enTitleHtml : item.titleHtml;
  vmDesc.textContent = isEn ? item.enDesc : item.desc;
  vmTags.innerHTML = isEn ? item.enTagsHtml : item.tagsHtml;
  vmCounter.textContent = (activeVideoIdx + 1) + ' / ' + VIDEO_ITEMS.length;
  const plainTitle = vmTitle.textContent.trim();
  const waMsg = isEn
    ? ('Hello, I watched the video (' + plainTitle + ') and would like to book an inspection at M-Tech')
    : ('السلام عليكم، شفت فيديو (' + plainTitle + ') وعايز أحجز فحص في مركز M-Tech');
  vmWaBtn.href = WA_URL + '?text=' + encodeURIComponent(waMsg);

  vmFallback.hidden = true;
  vmStatus.hidden = false;
  vmStatusText.textContent = isEn ? 'Loading video...' : 'جاري تحميل الفيديو...';

  vmVideo.pause();
  vmVideo.poster = item.poster;
  vmVideo.src = item.src;

  if (shouldPlay) {
    const p = vmVideo.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        vmStatus.hidden = true;
      });
    }
  }
}

function openVideoModal(idx, triggerEl) {
  prevVideoFocus = triggerEl || document.activeElement;
  videoModal.style.display = 'flex';
  videoModal.classList.add('on');
  videoModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  updateScrollUI();
  loadVideoAtIndex(idx, true);
  vmClose.focus();
}

function closeVideoModal() {
  if (!videoModal.classList.contains('on')) return;
  videoModal.classList.remove('on');
  videoModal.style.display = 'none';
  videoModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  vmVideo.pause();
  vmVideo.removeAttribute('src');
  vmVideo.load();
  vmStatus.hidden = true;
  vmFallback.hidden = true;
  updateScrollUI();
  if (prevVideoFocus && prevVideoFocus.focus && prevVideoFocus.isConnected) {
    prevVideoFocus.focus();
  }
}

document.querySelectorAll('.v-card[data-vid-idx]').forEach((card) => {
  card.addEventListener('click', () => {
    const idx = Number(card.dataset.vidIdx) || 0;
    openVideoModal(idx, card);
  });
});

vmClose.addEventListener('click', closeVideoModal);
videoModal.addEventListener('click', (e) => {
  if (e.target === videoModal) closeVideoModal();
});
vmPrev.addEventListener('click', () => loadVideoAtIndex(activeVideoIdx - 1, true));
vmNext.addEventListener('click', () => loadVideoAtIndex(activeVideoIdx + 1, true));
vmRetry.addEventListener('click', () => loadVideoAtIndex(activeVideoIdx, true));

vmVideo.addEventListener('waiting', () => { if (videoModal.classList.contains('on') && vmFallback.hidden) vmStatus.hidden = false; });
vmVideo.addEventListener('canplay', () => { vmStatus.hidden = true; });
vmVideo.addEventListener('playing', () => { vmStatus.hidden = true; vmFallback.hidden = true; });
vmVideo.addEventListener('error', () => {
  if (!videoModal.classList.contains('on') || !vmVideo.getAttribute('src')) return;
  vmStatus.hidden = true;
  vmFallback.hidden = false;
});

document.addEventListener('keydown', (e) => {
  if (!videoModal.classList.contains('on')) return;
  if (e.key === 'Escape') { e.preventDefault(); closeVideoModal(); return; }
  if (e.key === 'ArrowLeft') { e.preventDefault(); loadVideoAtIndex(activeVideoIdx + (currentLang === 'en' ? -1 : 1), true); return; }
  if (e.key === 'ArrowRight') { e.preventDefault(); loadVideoAtIndex(activeVideoIdx + (currentLang === 'en' ? 1 : -1), true); return; }
  if (e.key === 'Tab') {
    const focusable = [...videoModal.querySelectorAll('a[href],button:not([disabled]),video,[tabindex]:not([tabindex="-1"])')]
      .filter((el) => el.getClientRects().length > 0);
    if (!focusable.length) { e.preventDefault(); return; }
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden && videoModal.classList.contains('on')) vmVideo.pause();
});

// 8) اللغة EN/AR — تبديل كامل ومتكامل لكل أقسام الموقع مع الحفاظ التام على العربية الأصلية
const origState = new WeakMap();
const origAttrState = new WeakMap();
function saveOrigHTML(el) {
  if (el && !origState.has(el)) origState.set(el, el.innerHTML);
}
function restoreOrigHTML(el) {
  if (el && origState.has(el)) el.innerHTML = origState.get(el);
}
function saveOrigAttr(el, attr) {
  if (!el) return;
  let rec = origAttrState.get(el);
  if (!rec) { rec = {}; origAttrState.set(el, rec); }
  if (!(attr in rec) && el.hasAttribute(attr)) rec[attr] = el.getAttribute(attr);
}
function restoreOrigAttrs(el) {
  const rec = el && origAttrState.get(el);
  if (!rec) return;
  Object.entries(rec).forEach(([a, v]) => el.setAttribute(a, v));
}

const origTitle = 'M-Tech سيارات مصر – فحص وصيانة وبرمجة السيارات | المحلة الكبرى';
const EN_SINGLE_HTML = [
  ['#brandLink span', 'Cars Egypt'],
  ['#desktopAlign span', 'All Services'],
  ['#topCall .call-lbl', 'Call'],
  ['.hero-eyebrow', 'El-Mahalla El-Kubra · Over 70 Years of Experience'],
  ['.hero h1', 'Pre-Purchase Car Inspection in El-Mahalla: <em>Body, Zinc (+Zn)</em> &amp; Paint Thickness Testing'],
  ['.hero .lead', 'Before paying for a used car, know its true condition: was it repainted, repaired, or had panels replaced? M-Tech inspects the chassis, ECU computer, and electronics so you decide with full clarity—backed by 70+ years of experience.'],
  ['.types .hours-note', 'Friday: Pre-purchase inspection by prior booking'],
  ['#about-us .eyebrow', 'About Us — M-Tech Cars Egypt'],
  ['#about-us h2', '70 Years of Heritage Evolving with Technology'],
  ['#about-us .about-card:first-child .muted-p:nth-of-type(1)', 'M-Tech Cars Egypt in <b>El-Mahalla El-Kubra — El-Bahr St., in front of Khan El-Khalili Mall, next to El-Quds Hospital</b> — built on over <b>70 years</b> of family automotive heritage, evolved today into a dedicated center for <b>pre-purchase vehicle inspection, body &amp; zinc (+Zn) micron paint testing, and computer diagnostics &amp; coding</b>.'],
  ['#about-us .about-card:first-child .muted-p:nth-of-type(2)', 'We neither buy nor sell — we only inspect. Our mission is to give you a <b>documented technical picture with photos and measurements</b> to help you decide or negotiate with confidence, with an optional <b>PDF</b> report and smart <b>AI</b> evaluation correlating data with age and mileage.'],
  ['#about-us .about-card:nth-child(2) h3', 'Our Journey in Brief'],
  ['#video-proof .vp-head .eyebrow', 'Watch Real Inspections'],
  ['#video-proof .vp-head h2', 'Not Just Claims — <em>See How We Inspect</em>'],
  ['#video-proof .vp-head p', '5 short clips showing the difference between a basic check and an M-Tech inspection — choose any video and tap to watch instantly.'],
  ['#video-proof .vp-foot .btn.wa', 'Book Your Inspection &amp; See Your Report'],
  ['#video-proof .vp-foot .btn.line', 'Learn More About Zinc Testing'],
  ['#priceStrip', '<strong>Inspections start from EGP 600</strong><span> — final package confirmed on WhatsApp by car &amp; inspection type.</span>'],
  ['.report-card-txt b', 'See a real inspection report sample'],
  ['.report-card-txt small', 'Full engineering report (PDF) — customer data hidden • 93% score with documented notes'],
  ['.report-card-btn', 'Open sample ↗'],
  ['.report-cta .price-strip', '<strong>Inspections start from EGP 600</strong><span> — booking &amp; confirmation on WhatsApp.</span>'],
  ['#ai-eval-cta .ai-eval-banner-cta-title', '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12h8M12 8v8"/></svg> Want a Smart AI Evaluation for Your Car?'],
  ['#ai-eval-cta button.btn.wa', 'AI Evaluation — Try Now'],
  ['#ai-eval-cta small', 'Analyzes micron, zinc &amp; mileage'],
  ['#zinc-check .eyebrow', 'Advanced Body Inspection'],
  ['#zinc-check .split > div:first-child p:nth-of-type(1)', 'Steel body panels carry a protective zinc galvanization layer beneath the paint. If two matching panels on the car show a discrepancy in that layer, it’s a sign worth checking: sanding, welding, or panel replacement may have occurred.'],
  ['#zinc-check .zinc-note', 'This test adds critical proof beyond paint micron thickness alone, evaluated alongside symmetric panels and full diagnostics.'],
  ['#zinc-check .diagram-caption', 'Illustrative diagram only; actual layer thickness varies by vehicle.'],
  ['#used-check .eyebrow', 'Pre-Purchase Protocol'],
  ['#used-check h2', 'Used Car Pre-Purchase Inspection'],
  ['#used-check .muted-p', 'Our inspection covers the body structure, electronic control units, and vehicle electrics—so you know the real condition before agreeing on price.'],
  ['#services-carousel .svc-head h2', 'Computerized Car Diagnostics &amp; Coding Services'],
  ['#services-carousel .svc-head .muted-p', 'Direct root-cause diagnostics using Live Data and bi-directional actuation tests, instead of guessing and swapping parts.'],
  ['#openAllSvcModal', 'All Services Window'],
  ['#svcCarouselWrap .svc-bar > span', 'Swipe left or right to browse all 25 services — auto-advances every 3 seconds when viewing (pauses on touch/scroll)'],
  ['#testimonials .eyebrow', 'Client Trust'],
  ['#testimonials h2', 'Reviews from Our Clients'],
  ['#testimonials .muted-p', 'Real experiences from our center’s clients — check our Facebook page for more.'],
  ['#faq .eyebrow', 'Frequently Asked Questions'],
  ['#faq h2', 'Everything You Need to Know Before Booking'],
  ['#contact-info .eyebrow', 'Visit Us &amp; Book'],
  ['#contact-info h2', 'Address &amp; Working Hours'],
  ['#contact-info .info > .box h3', 'Address'],
  ['#contact-info .info > .box .box-lead', 'El-Mahalla El-Kubra, El-Bahr St., in front of Khan El-Khalili Mall, next to El-Quds Hospital.'],
  ['#contact-info .info > .box a.btn.line', 'Open in Google Maps'],
  ['#copyAddrBtn', 'Copy Address'],
  ['#contact-info .info-stack .box:first-child h3', 'Working Hours'],
  ['#contact-info .info-stack .box:first-child p', 'Daily from 10:00 AM to 7:00 PM.<br>Friday: Pre-purchase inspection only, by prior booking.'],
  ['#contact-info .info-stack .box:last-child h3', 'Booking &amp; Inquiries'],
  ['#contact-info .info-stack .box:last-child .btn.wa', 'Message on WhatsApp'],
  ['#contact-info .info-stack .box:last-child .btn.fb', 'Our Facebook Page'],
  ['footer .footer-inner span', 'M-Tech Cars Egypt – El-Mahalla El-Kubra. Pre-purchase inspection, body &amp; zinc testing, computer diagnostics &amp; coding.'],
  ['footer .fb-link', 'Our Facebook Page'],
  ['#bookingBar .booking-meta b', 'Ready to inspect your car?'],
  ['#bookingBar .booking-meta small', 'Instant reply 10AM–7PM'],
  ['#bookingBar .btn.wa', 'WhatsApp'],
  ['#bookingBar .booking-dir', 'Directions'],
  ['.social-fab .s-pill.fb span', 'Facebook'],
  ['.social-fab .s-pill.wa span', 'WhatsApp'],
  ['#vmStatusText', 'Loading video...'],
  ['#vmFallbackMsg', 'Unable to play video right now — please retry or request the inspection clip directly on WhatsApp.'],
  ['#vmRetry', 'Retry'],
  ['#videoModal .vm-fallback-acts .btn.wa', 'Request Video on WhatsApp'],
  ['#vmPrev', '‹ Prev'],
  ['#vmNext', 'Next ›'],
  ['#vmWaBtn', 'Book This Inspection on WhatsApp']
];

const EN_LIST_HTML = [
  ['.navlinks a, .navlinks button', ['About', 'Videos', 'AI Rating', 'Services (25)', 'Zinc <bdi dir="ltr" class="bidi-ltr">(+Zn)</bdi>', 'Pre-Purchase', 'Contact']],
  ['.mob-subnav a, .mob-subnav button', ['About', '🎬 Videos', 'AI Rating', 'All Services (25)', 'Zinc <bdi dir="ltr" class="bidi-ltr">(+Zn)</bdi>', 'Pre-Purchase', 'ECU &amp; Coding', 'Location']],
  ['.hero .trust-bar span', ['<b>5.0★</b> 5-Star Google Maps Rating', '<b>3,200+</b> Cars Inspected', '<b>PDF + Photos</b> Verified Report', '<b>Trusted</b> Inspection']],
  ['.hero .cta a', ['Book on WhatsApp', 'View Location on Map', 'Visit Our Facebook Page']],
  ['.hero .types button', ['European', 'Asian', 'American']],
  ['#about-us .about-card:first-child ul li', [
    'Neutral inspection — no favoritism to seller or bias toward buyer',
    'Modern diagnostic tools: advanced ECU scanner, endoscope camera, paint &amp; UV gauges',
    'We inspect European, Asian &amp; American cars depending on model and tool support'
  ]],
  ['#about-us .about-stats .stat span', ['Years Experience', 'Cars Inspected', 'Diagnostic &amp; Coding Services', '5-Star Google Maps Rating']],
  ['#about-us .timeline .tl-item b', ['Foundation — Family Heritage', 'Inspection Specialization', 'Modern Technology', 'Smart AI Evaluation']],
  ['#about-us .timeline .tl-item small', [
    'Over 70 years of hands-on automotive maintenance in El-Mahalla El-Kubra across generations.',
    'Transforming into a dedicated pre-purchase inspection center serving buyers with complete neutrality.',
    'Advanced diagnostics, zinc (+Zn) body testing, and real-time Live Data instead of guesswork.',
    'Photo &amp; PDF documented reports correlating readings with vehicle condition to aid negotiation.'
  ]],
  ['#about-us .about-card:nth-child(2) > div:last-child a', ['Book Inspection Now', 'View Address']],
  ['#zinc-check .layers > div', [
    '<span class="tabular-nums">01 · Clearcoat &amp; Paint</span><small>Measured in microns</small>',
    '<span class="tabular-nums">02 · Body Filler</span><small>If present</small>',
    '<span class="tabular-nums">03 · Zinc Layer <bdi dir="ltr" class="bidi-ltr">(+Zn)</bdi></span><small>Galvanization</small>',
    '<span class="tabular-nums">04 · Original Steel</span>'
  ]],
  ['#used-check .list-num li .step-card-inner > span:last-child, #used-check .list-num li .step-card-btn > span:last-child', [
    'Paint micron thickness &amp; body structure inspection (repaint &amp; filler detection)',
    'Zinc (+Zn) galvanization layer inspection beneath the paint',
    'Engine, gearbox, ABS &amp; airbag ECU computer scan',
    'Live Data analysis &amp; electronic actuation tests',
    'Battery, starter motor &amp; alternator charging check',
    'Electrical &amp; electronic systems inspection',
    'Engine cylinder endoscope camera inspection when needed',
    'AI vehicle evaluation with illustrated technical report &amp; PDF<span class="step-action-hint">Tap for Smart Evaluation Details ↗</span>'
  ]],
  ['.filter-chips button', ['All (25)', 'Body &amp; Paint', 'Electrical &amp; Battery', 'ECU &amp; Diagnostics', 'Coding &amp; Reset']],
  ['#testimonials .t-card p', [
    'Very thorough inspection—they caught a repainted rear door that wasn’t visible at all. The photo report helped me negotiate the price.',
    'The computer and electrical check pinpointed the check-engine cause on the first visit without wasting money replacing random parts.',
    'The zinc galvanization test saved me—found an old body repair. Respectful team and punctual appointments.'
  ]],
  ['#testimonials .t-card small', [
    'A. M — Hyundai Elantra 2019 · via Facebook',
    'M. E — Kia Sportage 2021 · via Facebook',
    'H. S — Renault Logan 2018 · via Facebook'
  ]],
  ['#faq .faq-q', [
    'How long does a full inspection take? <span>+</span>',
    'Are you open on Fridays? <span>+</span>',
    'Do I need to bring anything with me? <span>+</span>',
    'Do you provide an inspection warranty? <span>+</span>',
    'Does the inspection include a test drive? <span>+</span>'
  ]],
  ['#faq .faq-a p', [
    '35 to 55 minutes depending on vehicle condition and number of electronic modules. You get an immediate verbal walkthrough plus a photo/PDF report on request.',
    'Fridays are dedicated exclusively to pre-purchase buy/sell inspections by prior booking from 10:00 AM to 7:00 PM.',
    'The vehicle registration license, clearly visible odometer mileage, and any spare keys. Photos of the cluster and door jamb labels are helpful if available.',
    'The inspection provides documented technical proof of the car’s condition at the time of inspection with photos and measurements, clearly showing strengths and issues before you buy.',
    'We focus on stationary mechanical, structural, ECU computer, and Live Data diagnostics. Any test drive is strictly between buyer and seller outside center liability.'
  ]]
];

function applyLang(lang){
  currentLang = lang === 'en' ? 'en' : 'ar';
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'en' ? 'ltr' : 'rtl';
  document.querySelectorAll('.lang-switch button').forEach(b=>{
    const on = b.dataset.lang === currentLang;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });

  // Capturing original Arabic HTML & attributes on first run
  EN_SINGLE_HTML.forEach(([sel]) => {
    const el = document.querySelector(sel);
    if (el) saveOrigHTML(el);
  });
  EN_LIST_HTML.forEach(([sel]) => {
    document.querySelectorAll(sel).forEach(el => saveOrigHTML(el));
  });

  const infoCallP = document.querySelector('#contact-info .info-stack .box:last-child .box-lead');
  if (infoCallP && infoCallP.firstChild && infoCallP.firstChild.nodeType === 3) {
    if (!infoCallP.dataset.origPrefix) infoCallP.dataset.origPrefix = infoCallP.firstChild.nodeValue;
    infoCallP.firstChild.nodeValue = currentLang === 'en' ? 'WhatsApp or Call: ' : infoCallP.dataset.origPrefix;
  }

  const znH2 = document.querySelector('#zinc-check .zn-head');
  if (znH2) {
    saveOrigHTML(znH2);
    if (currentLang === 'en') {
      const svgSpan = znH2.querySelector('.zn-mark')?.outerHTML || '';
      znH2.innerHTML = svgSpan + 'Zinc Layer (Galvanization) Body Inspection';
    } else {
      restoreOrigHTML(znH2);
    }
  }

  if (currentLang === 'en') {
    document.title = 'M-Tech Cars Egypt – Vehicle Inspection, Diagnostics & Coding | El-Mahalla El-Kubra';
    EN_SINGLE_HTML.forEach(([sel, html]) => {
      const el = document.querySelector(sel);
      if (el) el.innerHTML = html;
    });
    EN_LIST_HTML.forEach(([sel, items]) => {
      const els = document.querySelectorAll(sel);
      els.forEach((el, i) => { if (items[i] !== undefined) el.innerHTML = items[i]; });
    });
  } else {
    document.title = origTitle;
    EN_SINGLE_HTML.forEach(([sel]) => {
      const el = document.querySelector(sel);
      if (el) restoreOrigHTML(el);
    });
    EN_LIST_HTML.forEach(([sel]) => {
      document.querySelectorAll(sel).forEach(el => restoreOrigHTML(el));
    });
  }

  // Video cards (strictly keep .v-info above .v-thumb!)
  document.querySelectorAll('.v-card[data-vid-idx]').forEach((card, i) => {
    const item = VIDEO_ITEMS[i];
    if (!item) return;
    saveOrigAttr(card, 'aria-label');
    const h3 = card.querySelector('.v-info h3');
    const p = card.querySelector('.v-info p');
    const tags = card.querySelector('.v-tags');
    const pillTxt = card.querySelector('.v-play-pill > span:last-child');
    [h3, p, tags, pillTxt].forEach(saveOrigHTML);
    if (currentLang === 'en') {
      h3.innerHTML = item.enTitleHtml;
      p.textContent = item.enDesc;
      tags.innerHTML = item.enTagsHtml;
      pillTxt.textContent = 'Tap to Play Video';
      card.setAttribute('aria-label', 'Play video: ' + h3.textContent.trim());
    } else {
      restoreOrigHTML(h3);
      restoreOrigHTML(p);
      restoreOrigHTML(tags);
      restoreOrigHTML(pillTxt);
      restoreOrigAttrs(card);
    }
  });

  // Search placeholder & dynamic labels/aria-labels
  if (svcSearch) {
    saveOrigAttr(svcSearch, 'placeholder');
    saveOrigAttr(svcSearch, 'aria-label');
    if (currentLang === 'en') {
      svcSearch.setAttribute('placeholder', 'Search: ABS, battery, gearbox, TPMS…');
      svcSearch.setAttribute('aria-label', 'Search services');
    } else {
      restoreOrigAttrs(svcSearch);
    }
  }
  const attrPairs = [
    ['.navlinks', 'aria-label', 'Main navigation'],
    ['.mob-subnav', 'aria-label', 'Mobile quick navigation'],
    ['.trust-bar', 'aria-label', 'Trust indicators'],
    ['#dots', 'aria-label', 'Service slides'],
    ['.filter-bar', 'aria-label', 'Search and filter services'],
    ['.filter-chips', 'aria-label', 'Category filters'],
    ['#bookingBar', 'aria-label', 'Quick booking'],
    ['.social-fab', 'aria-label', 'Quick contact links'],
    ['#zinc-check .layers', 'aria-label', 'Vehicle body layers from outside to inside: clearcoat & paint, body filler if present, zinc (+Zn), original steel'],
    ['#contact-info iframe', 'title', 'M-Tech Cars Egypt location in El-Mahalla El-Kubra'],
    ['#desktopAlign', 'aria-label', 'All Services (25 Services)'],
    ['#topCall', 'aria-label', 'Call 01126255508'],
    ['#homeFabDesk', 'title', 'Back to top'],
    ['#homeFabDesk', 'aria-label', 'Back to top of page'],
    ['#carPrev', 'aria-label', 'Previous slide'],
    ['#carNext', 'aria-label', 'Next slide'],
    ['#svcNext', 'aria-label', 'Next service'],
    ['#svcPrev', 'aria-label', 'Previous service'],
    ['#dlgX', 'aria-label', 'Close'],
    ['#vmClose', 'aria-label', 'Close video'],
    ['.ai-eval-d', 'aria-label', 'AI Vehicle Evaluation'],
    ['.ai-eval-d', 'title', 'AI Vehicle Evaluation'],
    ['.ai-eval-m', 'aria-label', 'AI Vehicle Evaluation'],
    ['.ai-eval-m', 'title', 'AI Vehicle Evaluation']
  ];
  attrPairs.forEach(([sel, attr, enVal]) => {
    const el = document.querySelector(sel);
    if (!el) return;
    saveOrigAttr(el, attr);
    if (currentLang === 'en') el.setAttribute(attr, enVal);
    else restoreOrigAttrs(el);
  });

  // Zinc layers aria-label
  layers.forEach(l => l.setAttribute('aria-label', l.textContent.trim()));

  // Rebuild dynamic widgets cleanly in current language
  updateToggleSvcBtnText();
  renderHotspots();
  rebuildMobileCarousel();
  requestAnimationFrame(() => jumpCarTrack(activeSlide + 1));
  applyFilter();
  if (videoModal.classList.contains('on')) loadVideoAtIndex(activeVideoIdx, false);

  try { localStorage.setItem('mtech_lang_v2', currentLang); } catch {}
}
document.querySelectorAll('.lang-switch button').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));
try { const saved = localStorage.getItem('mtech_lang_v2'); applyLang(saved === 'en' ? 'en' : 'ar'); } catch { applyLang('ar'); }

// 10) اختصارات كيبورد لشريط الخدمات
document.addEventListener('keydown', (e)=>{
  if(videoModal.classList.contains('on') || dlg.classList.contains('on')) return;
  if(e.target.tagName==='INPUT' || e.target.tagName==='TEXTAREA' || e.target.isContentEditable) return;
  if(e.key==='ArrowRight' || e.key==='ArrowLeft'){
    const inServices = document.getElementById('services-carousel')?.getBoundingClientRect();
    const visible = inServices && inServices.top < window.innerHeight*0.75 && inServices.bottom > window.innerHeight*0.25;
    if(visible){
      e.preventDefault();
      if(e.key==='ArrowRight') { svcPauseAuto(3000); stepSvc(1); }
      else { svcPauseAuto(3000); stepSvc(-1); }
    }
  }
});

/* ===== Optional measurement (disabled until owner adds GA4/Plausible ID in localStorage 'mtech_ga4') ===== */
(function(){
  try {
    var ga4 = localStorage.getItem('mtech_ga4') || '';
    window.mtechTrack = function(action, label){
      try {
        if (window.gtag && ga4) { gtag('event', action, {event_label: label || ''}); }
        if (window.plausible) { plausible(action, {props:{label: label || ''}}); }
      } catch(e) {}
      try { console.debug('[M-Tech track]', action, label || ''); } catch(e) {}
    };
    if (ga4) {
      var s = document.createElement('script'); s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ga4);
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function(){ dataLayer.push(arguments); };
      gtag('js', new Date()); gtag('config', ga4);
    }
    document.addEventListener('click', function(e){
      var a = e.target.closest && e.target.closest('a[href*="wa.me"], a[href^="tel:"], a[href$="sample-report.pdf"]');
      if (!a) return;
      var href = a.getAttribute('href') || '';
      var action = href.indexOf('wa.me') >= 0 ? 'whatsapp_click' : (href.indexOf('tel:') === 0 ? 'call_click' : 'sample_report_open');
      window.mtechTrack(action, (a.textContent || '').trim().slice(0, 60));
    }, true);
  } catch(e) {}
})();
/* ===== PWA: register service worker (same-origin only) ===== */
if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
  window.addEventListener('load', function(){ navigator.serviceWorker.register('sw.js').catch(function(){}); });
}
