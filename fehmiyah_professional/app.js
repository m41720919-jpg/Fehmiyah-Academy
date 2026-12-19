const $=id=>document.getElementById(id);
// Gentle, friendly feedback: celebrate effort and comfort without guilt.
function showEncouragement(message, celebrate=false){
 const toast=document.getElementById("celebrationToast");
 if(!toast) return;
 toast.textContent=(celebrate?"✦ ✨ 🌸  ":"♡  ")+message+(celebrate?"  🌸 ✨ ✦":"");
 toast.hidden=false; toast.classList.remove("show","party"); void toast.offsetWidth;
 toast.classList.add("show"); if(celebrate) toast.classList.add("party");
 clearTimeout(window.faToastTimer); window.faToastTimer=setTimeout(()=>{toast.classList.remove("show","party");toast.hidden=true;},4200);
}

const todayKey=new Date().toISOString().slice(0,10);
$("today").textContent=new Intl.DateTimeFormat("ur-PK",{dateStyle:"full"}).format(new Date());
const prayers=["فجر","ظہر","عصر","مغرب","عشاء"];
let prayerState=JSON.parse(localStorage.getItem("fa-prayers-"+todayKey)||"[]");
const prayerRoot=$("prayers");
prayers.forEach(name=>{const l=document.createElement("label");l.className="prayer";const c=document.createElement("input");c.type="checkbox";c.checked=prayerState.includes(name);c.addEventListener("change",()=>{prayerState=c.checked?[...prayerState,name]:prayerState.filter(x=>x!==name);localStorage.setItem("fa-prayers-"+todayKey,JSON.stringify(prayerState));updatePrayers()});l.append(c,document.createTextNode(name));prayerRoot.append(l)});
function updatePrayers(){$("prayerStat").textContent=`${prayerState.length} / 5`}updatePrayers();
let darood=Number(localStorage.getItem("fa-darood-"+todayKey)||0);
function updateDarood(){$("counter").textContent=darood;$("daroodStat").textContent=darood;localStorage.setItem("fa-darood-"+todayKey,String(darood))}updateDarood();
$("countBtn").onclick=()=>{darood++;updateDarood()};
$("addManual").onclick=()=>{const n=Number($("manualCount").value);if(Number.isInteger(n)&&n>0){darood+=n;updateDarood();$("manualCount").value=""}};
const taskBank=[
["آج کسی ایک نعمت پر دل سے الحمدللہ کہیں۔","شکرگزاری"],["گھر میں کسی کی مدد بغیر کہے کریں۔","خدمت"],["آج گفتگو میں نرم لہجہ اختیار کریں۔","حسنِ اخلاق"],["کسی ایک شخص کو خلوص سے دعا دیں۔","محبت"],["غیبت سے بچنے کی خاص کوشش کریں۔","زبان کی حفاظت"],["والدین یا بڑوں کا حال پوچھیں۔","حقوق العباد"],["کسی کی غلطی معاف کرنے کی کوشش کریں۔","درگزر"],["آج ایک سچ بات کہیں چاہے مشکل ہو۔","سچائی"],["کسی پریشان شخص کی بات توجہ سے سنیں۔","ہمدردی"],["اپنے کمرے یا جگہ کو صاف رکھیں۔","ذمہ داری"],["کسی کو اچھے الفاظ سے حوصلہ دیں۔","اچھا اخلاق"],["اپنے وقت کا ایک حصہ مفید کام کو دیں۔","وقت کی قدر"],["کسی نعمت کو ضائع ہونے سے بچائیں۔","احساس"],["آج دل میں کسی کے لیے کینہ نہ رکھیں۔","صفائیِ قلب"],["کسی ضرورت مند کے لیے آسانی پیدا کریں۔","خدمتِ خلق"],["اپنی غلطی تسلیم کرکے معذرت کریں۔","تواضع"],["آج ایک غیر ضروری شکایت سے بچیں۔","قناعت"],["کسی کے کام کی تعریف اور شکریہ ادا کریں۔","قدردانی"],["غصہ آئے تو خاموشی اور صبر اختیار کریں۔","بردباری"],["علم کی کوئی ایک بات سیکھ کر عمل کریں۔","علم و عمل"]];
function dailyTasks(){const start=new Date(new Date().getFullYear(),0,0);const day=Math.floor((new Date()-start)/86400000);return [0,1,2].map((v)=>taskBank[(day*3+v)%taskBank.length])}
const taskKey="fa-tasks-"+todayKey;let taskDone=JSON.parse(localStorage.getItem(taskKey)||"[]");
function renderTasks(){const root=$("tasks");root.innerHTML="";dailyTasks().forEach(([title,tag],i)=>{const l=document.createElement("label");l.className="task";const c=document.createElement("input");c.type="checkbox";c.checked=taskDone.includes(i);c.onchange=()=>{taskDone=c.checked?[...taskDone,i]:taskDone.filter(x=>x!==i);localStorage.setItem(taskKey,JSON.stringify(taskDone));updateTaskCount();if(c.checked){showEncouragement("ماشاء اللہ! آپ نے ایک خوبصورت نیکی مکمل کی۔ اللہ قبول فرمائے۔",true)}else{showEncouragement("کوئی بات نہیں، اپنی رفتار سے دوبارہ کوشش کریں۔ آپ اکیلی نہیں ہیں۔")}};const d=document.createElement("span");const b=document.createElement("b");b.textContent=title;const s=document.createElement("small");s.textContent=tag;d.append(b,s);l.append(c,d);root.append(l)});updateTaskCount()}
function updateTaskCount(){$("taskStat").textContent=`${taskDone.length} / 3`;$("taskMessage").textContent=taskDone.length===3?"ماشاءاللہ! آج کے تمام ٹاسکس مکمل ہوگئے۔ اللہ آپ کی کوشش قبول فرمائے۔":"آج کا ایک اچھا عمل بھی قیمتی ہے۔ اگر رہ جائے تو کل نرمی سے دوبارہ آغاز کریں۔"}renderTasks();
$("newTasks").onclick=()=>{$("taskMessage").textContent="روزانہ کے ٹاسکس تاریخ کے مطابق خود تبدیل ہوتے ہیں۔"};
const prompts=["آج کسی ایک شخص کا شکریہ ادا کریں جس نے آپ کے لیے آسانی پیدا کی۔","آج اپنی کسی ایک چھوٹی کامیابی پر اللہ کا شکر ادا کریں۔","آج کسی نعمت کو پہچان کر الحمدللہ کہیں۔","آج کسی ایسے شخص کے لیے دعا کریں جس نے آپ کی مدد کی۔","آج اپنے گھر والوں کی کسی ایک خوبی کو سراہیں۔"];
let pi=new Date().getDate()%prompts.length;$("gratitudePrompt").textContent=prompts[pi];$("anotherPrompt").onclick=()=>{pi=(pi+1)%prompts.length;$("gratitudePrompt").textContent=prompts[pi]};
const fields=["gratitude","akhlaq","istighfar","intention"];const saved=JSON.parse(localStorage.getItem("fa-muhasaba-"+todayKey)||"{}");fields.forEach(k=>$(k).value=saved[k]||"");
$("saveMuhasaba").onclick=()=>{const obj={};fields.forEach(k=>obj[k]=$(k).value);localStorage.setItem("fa-muhasaba-"+todayKey,JSON.stringify(obj));$("saveStatus").textContent="الحمدللہ! آج کا محاسبہ اسی ڈیوائس پر محفوظ ہوگیا۔"};
let installEvent;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installEvent=e;$("installBtn").hidden=false});$("installBtn").onclick=async()=>{if(installEvent){installEvent.prompt();await installEvent.userChoice;installEvent=null;$("installBtn").hidden=true}};
if("serviceWorker"in navigator&&location.protocol.startsWith("http"))addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));


// Separate daily counters and favourites for the academy's adhkar and duas.
const azkarData=[
["استغفار","أَسْتَغْفِرُ اللهَ رَبِّيْ مِنْ كُلِّ ذَنْبٍ وَأَتُوْبُ إِلَيْهِ"],
["تسبیح و تحمید","سُبْحَانَ اللهِ وَبِحَمْدِهِ، سُبْحَانَ اللهِ الْعَظِيمِ"],
["جنت کا خزانہ","لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ"],
["کلمۂ توحید","لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ"],
["تسبیحاتِ فاطمہؓ","سُبْحَانَ اللهِ (33) • الْحَمْدُ لِلَّهِ (33) • اللهُ أَكْبَرُ (34)"],
["دعائے یونسؑ","لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ"],
["درودِ پاک","اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ"]
];
const duasData=[
["دنیا و آخرت کی بھلائی","رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ"],
["علم میں اضافہ","رَبِّ زِدْنِي عِلْمًا"],
["دل کی ثابت قدمی","يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ"],
["آسانی کی دعا","اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا"],
["والدین کے لیے دعا","رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا"],
["نفع بخش علم اور پاکیزہ رزق","اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا"],
["عافیت کی دعا","اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ"]
];
const safeRead=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
const safeWrite=(key,value)=>localStorage.setItem(key,JSON.stringify(value));
let azkarCounts=safeRead("fa-azkar-counts-"+todayKey,{});
let duaCounts=safeRead("fa-dua-counts-"+todayKey,{});
let favAzkar=safeRead("fa-fav-azkar",[]);
let favDuas=safeRead("fa-fav-duas",[]);
let azkarIndex=0,duaIndex=0;
function fillChoices(id,data){const select=$(id);data.forEach(([name],i)=>{const option=document.createElement("option");option.value=i;option.textContent=name;select.append(option)})}
fillChoices("azkarSelect",azkarData);fillChoices("duaSelect",duasData);
function updateAzkar(){ $("azkarText").textContent=azkarData[azkarIndex][1];$("azkarCount").textContent=azkarCounts[azkarIndex]||0;$("azkarFav").textContent=favAzkar.includes(azkarIndex)?"♥ پسندیدہ میں شامل":"♡ پسندیدہ بنائیں"; }
function updateDua(){ $("duaText").textContent=duasData[duaIndex][1];$("duaCount").textContent=duaCounts[duaIndex]||0;$("duaFav").textContent=favDuas.includes(duaIndex)?"♥ پسندیدہ میں شامل":"♡ پسندیدہ بنائیں"; }
function renderFavourites(){
 const a=$("favAzkarList"),d=$("favDuaList");a.replaceChildren();d.replaceChildren();
 favAzkar.forEach(i=>{const li=document.createElement("li");li.textContent=azkarData[i]?.[0]||"";a.append(li)});
 favDuas.forEach(i=>{const li=document.createElement("li");li.textContent=duasData[i]?.[0]||"";d.append(li)});
 if(!favAzkar.length)a.textContent="ابھی کوئی ذکر شامل نہیں۔";
 if(!favDuas.length)d.textContent="ابھی کوئی دعا شامل نہیں۔";
}
$("azkarSelect").onchange=()=>{azkarIndex=Number($("azkarSelect").value);updateAzkar()};
$("duaSelect").onchange=()=>{duaIndex=Number($("duaSelect").value);updateDua()};
$("azkarPlus").onclick=()=>{azkarCounts[azkarIndex]=(azkarCounts[azkarIndex]||0)+1;safeWrite("fa-azkar-counts-"+todayKey,azkarCounts);updateAzkar();$("azkarMessage").textContent="ماشاءاللہ! اللہ تعالیٰ آپ کا ذکر قبول فرمائے۔"};
$("duaPlus").onclick=()=>{duaCounts[duaIndex]=(duaCounts[duaIndex]||0)+1;safeWrite("fa-dua-counts-"+todayKey,duaCounts);updateDua();$("duaMessage").textContent="اللہ تعالیٰ آپ کی دعاؤں کو قبول فرمائے۔"};
$("azkarReset").onclick=()=>{azkarCounts[azkarIndex]=0;safeWrite("fa-azkar-counts-"+todayKey,azkarCounts);updateAzkar();};
$("duaReset").onclick=()=>{duaCounts[duaIndex]=0;safeWrite("fa-dua-counts-"+todayKey,duaCounts);updateDua();};
$("azkarFav").onclick=()=>{favAzkar=favAzkar.includes(azkarIndex)?favAzkar.filter(i=>i!==azkarIndex):[...favAzkar,azkarIndex];safeWrite("fa-fav-azkar",favAzkar);updateAzkar();renderFavourites()};
$("duaFav").onclick=()=>{favDuas=favDuas.includes(duaIndex)?favDuas.filter(i=>i!==duaIndex):[...favDuas,duaIndex];safeWrite("fa-fav-duas",favDuas);updateDua();renderFavourites()};
updateAzkar();updateDua();renderFavourites();
// Celebrate each zikr/dua tap with warm feedback.
$("azkarPlus").addEventListener("click",()=>showEncouragement("ماشاء اللہ! آپ کا ذکر آپ کے نامۂ اعمال کی خوبصورت کوشش ہے۔",true));
$("duaPlus").addEventListener("click",()=>showEncouragement("اللہ تعالیٰ آپ کی دعا قبول فرمائے اور آپ کے دل کو سکون دے۔",true));

