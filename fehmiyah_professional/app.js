const $=id=>document.getElementById(id);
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
function renderTasks(){const root=$("tasks");root.innerHTML="";dailyTasks().forEach(([title,tag],i)=>{const l=document.createElement("label");l.className="task";const c=document.createElement("input");c.type="checkbox";c.checked=taskDone.includes(i);c.onchange=()=>{taskDone=c.checked?[...taskDone,i]:taskDone.filter(x=>x!==i);localStorage.setItem(taskKey,JSON.stringify(taskDone));updateTaskCount()};const d=document.createElement("span");const b=document.createElement("b");b.textContent=title;const s=document.createElement("small");s.textContent=tag;d.append(b,s);l.append(c,d);root.append(l)});updateTaskCount()}
function updateTaskCount(){$("taskStat").textContent=`${taskDone.length} / 3`;$("taskMessage").textContent=taskDone.length===3?"ماشاءاللہ! آج کے تمام ٹاسکس مکمل ہوگئے۔":"آج کا ایک اچھا عمل بھی قیمتی ہے۔"}renderTasks();
$("newTasks").onclick=()=>{$("taskMessage").textContent="روزانہ کے ٹاسکس تاریخ کے مطابق خود تبدیل ہوتے ہیں۔"};
const prompts=["آج کسی ایک شخص کا شکریہ ادا کریں جس نے آپ کے لیے آسانی پیدا کی۔","آج اپنی کسی ایک چھوٹی کامیابی پر اللہ کا شکر ادا کریں۔","آج کسی نعمت کو پہچان کر الحمدللہ کہیں۔","آج کسی ایسے شخص کے لیے دعا کریں جس نے آپ کی مدد کی۔","آج اپنے گھر والوں کی کسی ایک خوبی کو سراہیں۔"];
let pi=new Date().getDate()%prompts.length;$("gratitudePrompt").textContent=prompts[pi];$("anotherPrompt").onclick=()=>{pi=(pi+1)%prompts.length;$("gratitudePrompt").textContent=prompts[pi]};
const fields=["gratitude","akhlaq","istighfar","intention"];const saved=JSON.parse(localStorage.getItem("fa-muhasaba-"+todayKey)||"{}");fields.forEach(k=>$(k).value=saved[k]||"");
$("saveMuhasaba").onclick=()=>{const obj={};fields.forEach(k=>obj[k]=$(k).value);localStorage.setItem("fa-muhasaba-"+todayKey,JSON.stringify(obj));$("saveStatus").textContent="الحمدللہ! آج کا محاسبہ اسی ڈیوائس پر محفوظ ہوگیا۔"};
let installEvent;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installEvent=e;$("installBtn").hidden=false});$("installBtn").onclick=async()=>{if(installEvent){installEvent.prompt();await installEvent.userChoice;installEvent=null;$("installBtn").hidden=true}};
if("serviceWorker"in navigator&&location.protocol.startsWith("http"))addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
