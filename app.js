const map=(name,q=name)=>`<a class="map" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}">${name} ↗</a>`;
const event=(time,title,detail='',place='')=>`<div class="event">${time?`<div class="time">${time}</div>`:''}<strong>${title}</strong>${detail?`<p>${detail}</p>`:''}${place?map(place):''}</div>`;
const days=[
['30','نونبر','نيويورك','الوصول وبداية الرحلة',
  event('14:50 ← 17:55','الرحلة الجوية إلى نيويورك','رحلة AT200: الدار البيضاء محمد الخامس، المحطة 1، إلى مطار جون إف كينيدي. المدة 8 ساعات و5 دقائق. الوصول المحلي 17:55. يُستحسن الحضور إلى المطار ثلاث ساعات قبل الإقلاع. آخر تسجيل: 13:50. يوم الوصول ممطر بحسب التوقعات الرسمية الصادرة في 26 نونبر.','Casablanca Mohammed V Airport Terminal 1')
  +event('بعد الوصول','فندق Element','311 West 39th Street، بين 8th و9th Avenue، نيويورك 10018. تسجيل الوصول من 15:00. رحلتكما تصلان بعد ذلك؛ أبلغا الفندق مسبقاً بتأخركما عن الساعة 18:00 حتى لا يُلغى الحجز. الإفطار مشمول. تأمين الغرفة 250 دولاراً يُحجز على البطاقة. هاتف الفندق: +1 212-643-0770. الحجز الحالي عبر الوكالة؛ لا تستعملا حجزاً مباشراً سابقاً أُلغي في 7 نونبر. لم يُحجز نقل خاص من المطار.','Element New York Times Square West 311 West 39th Street')],
['1','دجنبر','نيويورك','الأمم المتحدة ووسط مانهاتن',
  event('09:15','الوصول إلى مركز زوار الأمم المتحدة','801 First Avenue عند 45th St. وصول قبل البداية بساعة. ابدآ بمكتب تسجيل الزوار ثم التفتيش ثم مكتب الصندوق. احملا جوازي السفر الأصليين، ونسخة من التأكيد مطبوعة أو على الهاتف. لا طعام أو ماء أو حقائب كبيرة. الموافقة النهائية على الدخول تُستكمل يوم الزيارة؛ راقبا البريد صباح ذلك اليوم. التأخر أكثر من 15 دقيقة قد يلغي التذكرة دون استرداد. حافلة M42 تسير عبر 42nd St من جهة الفندق.','United Nations Visitor Centre 801 First Avenue New York')
  +event('10:15','جولة الأمم المتحدة بالفرنسية','محجوزة لشخصين.')
  +event('','جولة وسط المدينة','Grand Central ثم مكتبة نيويورك العامة وBryant Park.')
  +map('Grand Central Terminal')+' · '+map('New York Public Library Stephen A Schwarzman Building')+' · '+map('Bryant Park')
  +event('17:00','SUMMIT One Vanderbilt','دخول فقط، لشخصين.','SUMMIT One Vanderbilt')
  +'<p class="note">Jersey Gardens مسجّل أيضاً كتذكير لهذا اليوم؛ يلزم مراجعة ملاءمته لأن برنامج اليوم مزدحم.</p>'],
['2','دجنبر','نيويورك','تمثال الحرية',
  event('09:30','التفتيش الأمني في Battery Park','زيارة تمثال الحرية — القاعدة (Pedestal)، لشخصين. نقطة الانطلاق: Castle Clinton في Battery Park. يُفضّل الوصول قبل 30 دقيقة. أحضرا بطاقة هوية بصورة وبطاقة الدفع المستخدمة في الشراء. آخر دخول للقاعدة الساعة 15:30. أقرب محطتي مترو: South Ferry أو Bowling Green. لا تشتروا تذاكر من الباعة المتجولين.','Castle Clinton Battery Park New York')
  +event('بعد الظهر','وقت حر','بلا برنامج محدد. فرصة للراحة بعد الزيارة.')],
['3','دجنبر','فيلادلفيا','رحلة اليوم الواحد',
  event('08:23 ← 09:47','Amtrak: نيويورك إلى فيلادلفيا','قطار 141: Moynihan Train Hall إلى Philadelphia 30th St — <span class="badge">محجوز · مقعدان Coach</span>','Moynihan Train Hall New York')
  +event('14:40','Independence Hall','دخول عام لشخصين. أحضرا التذكرة مطبوعة أو على الهاتف، واحضروا قبل الموعد بـ30 دقيقة إلى مدخل التفتيش في 5th Street بين Chestnut وWalnut. التأخر قد يمنع الدخول. دورات المياه في Independence Visitor Center عند 6th وMarket، لا داخل القاعة.','Independence Hall Philadelphia')
  +event('','Liberty Bell وNational Constitution Center')
  +map('Liberty Bell Philadelphia')+' · '+map('National Constitution Center Philadelphia')
  +event('18:50 ← 20:12','العودة إلى نيويورك','قطار 654: Philadelphia 30th St إلى نيويورك — <span class="badge">محجوز · مقعدان Coach</span>','Philadelphia 30th Street Station')],
['4','دجنبر','نيويورك','اقتراحات اختيارية',
  event('','بلا التزام','يكفي اختيار فكرة واحدة، أو البقاء للراحة في الفندق. لا حاجة لإنجاز الكل.')
  +event('','القرية الشتوية في Bryant Park','قائمة حتى 28 فبراير 2027. محلات الأعياد يوم الجمعة 11:00–20:00، حتى 3 يناير 2027. التجوّل مجاني. دخول الحلبة مجاني واستئجار الزلاجات مدفوع إن رغبتما.','Bryant Park Winter Village')
  +event('','شجرة Rockefeller Center من الساحة','أُضيئت مساء 2 دجنبر، وتبقى حتى منتصف يناير 2027. مشاهدتها من الساحة بلا تذكرة.','Rockefeller Center Christmas Tree')
  +event('','واجهات Fifth Avenue','تجوّل قصير بلا حجز، ويمكن دمجه مع زيارة الشجرة.','Fifth Avenue New York')
  +event('','أو الراحة في الفندق','')],
['5','دجنبر','نيويورك','اقتراحات اختيارية',
  event('','بلا التزام','اختارا ما يناسبكما، أو ابقيا للراحة.')
  +event('','نزهة في Central Park','مفتوحة يومياً 06:00–01:00. الدخول مجاني.','Central Park New York')
  +event('','High Line','ممر مرتفع مجاني قرب الفندق. في دجنبر: 07:00–20:00. جزء Rail Yard Preserve يُغلق عند الغروب.','High Line 34th Street New York')
  +event('','ردهة Grand Central','يمكن زيارة القاعة الرئيسية بلا تذكرة أثناء عمل المحطة.','Grand Central Terminal')
  +event('','أو الراحة في الفندق','')],
['6','دجنبر','نيويورك','يوم خفيف قبل السفر',
  event('','برنامج خفيف أو راحة','غداً قطار واشنطن الساعة 07:25. لا ضغط لإنجاز برنامج طويل.')
  +event('','جسر بروكلين سيراً','ممر المشاة مجاني بلا حجز. أبعد من الفندق؛ مناسب فقط إن كانت الهمة موجودة.','Brooklyn Bridge')
  +event('','أو عودة هادئة إلى Bryant Park','محلات الأعياد يوم الأحد 10:00–20:00.','Bryant Park Winter Village')
  +event('','أو الراحة في الفندق','')
  +event('','تعديل أو إلغاء Embassy Suites','يلزم قبل 24 ساعة على الأقل من الوصول يوم 7 دجنبر؛ راجعا الساعة في الحجز الأصلي.')],
['7','دجنبر','واشنطن','من نيويورك إلى العاصمة',
  event('07:25 ← 11:04','Amtrak إلى واشنطن','قطار 183: نيويورك، Moynihan Train Hall، إلى Washington Union Station — <span class="badge">محجوز · مقعدان Coach</span>. مغادرة فندق Element قبل ذلك؛ نهاية تسجيل المغادرة حتى الساعة 12:00.','Moynihan Train Hall New York')
  +event('','Embassy Suites Washington DC Convention Center','900 10th Street NW. تسجيل الوصول من الساعة 16:00، والمغادرة حتى 11:00. الحجز مؤكد لأربع ليالٍ حتى 11 دجنبر. القطار يصل 11:04، قبل بدء التسجيل. يوجد طلب ترقية معلّق يُحسب فقط إن قُبل.','Embassy Suites Washington DC Convention Center 900 10th Street NW')
  +event('','منطقة الكابيتول','زيارة داخل المبنى غير محجوزة. يمكن التجوّل في المنطقة المحيطة دون تذكرة جولة. التحقق من حجز جولة داخلية أُجِّل ولم يُستكمل.','United States Capitol Washington DC')],
['8','دجنبر','واشنطن','مكتبة الكونغرس',
  event('15:00','مكتبة الكونغرس','دخول موقوت، مبنى توماس جيفرسون، 10 First Street SE، لشخصين.','Library of Congress Thomas Jefferson Building 10 First Street SE Washington')],
['9','دجنبر','واشنطن','اقتراحات اختيارية',
  event('','بلا التزام','يكفي متحف واحد أو نزهة قصيرة، أو الراحة في الفندق.')
  +event('','المشي في National Mall','مجاني وقريب من الفندق.','National Mall Washington DC')
  +event('','متحف التاريخ الطبيعي','مجاني بلا تصريح، 10:00–17:30، عند 10th Street وConstitution Avenue قرب الفندق.','National Museum of Natural History Washington DC')
  +event('','المعرض الوطني للفنون','National Gallery of Art: دخول مجاني بلا تذكرة، 10:00–17:00.','National Gallery of Art Washington DC')
  +event('','أو تجوّل في Georgetown، أو الراحة في الفندق','','Georgetown Washington DC')],
['10','دجنبر','واشنطن','نصب واشنطن',
  event('11:30','نصب واشنطن','دخول عام لشخصين. لا طعام ولا شراب (إلا كمية صغيرة مغلقة)، ولا حقائب أكبر من 18×16×8 بوصة. قد يُغلق النصب للطقس أو للسلامة؛ الرسوم غير قابلة للاسترداد في تلك الحالة.','Washington Monument')],
['11','دجنبر','نيويورك ثم المغادرة','العودة إلى المطار',
  event('07:45 ← 11:14','Amtrak إلى نيويورك','قطار 112: Washington Union Station إلى Moynihan Train Hall — <span class="badge">محجوز · مقعدان Coach</span>','Washington Union Station')
  +event('20:00','رحلة العودة إلى الدار البيضاء','رحلة AT201: من مطار جون إف كينيدي، المحطة 1. المدة 6 ساعات و50 دقيقة. آخر تسجيل: 19:00. يُستحسن الوصول إلى المطار حوالي 17:00. الوصول إلى الدار البيضاء في اليوم التالي، المحطة 2، الساعة 07:50.','John F Kennedy International Airport Terminal 1')],
['12','دجنبر','الدار البيضاء','الوصول إلى المغرب',
  event('07:50','الهبوط في مطار محمد الخامس','المحطة 2.','Casablanca Mohammed V Airport Terminal 2')]
];
document.getElementById('days').innerHTML='<h2>يومًا بيوم</h2>'+days.map(([n,m,c,t,b])=>`<article><div class="dayhead"><div class="daynum">${n}<small style="display:block">${m}</small></div><div><div class="city">${c} · 2026</div><h3>${t}</h3></div></div>${b}</article>`).join('');
document.getElementById('bookings').innerHTML=`<h2>الإقامة والزيارات والتنقل</h2><p class="muted">ملخص أسماء ومواعيد فقط، بلا أرقام تأكيد. ليس تذكرة سفر أو إثبات حجز.</p>
<article><h3>الطيران</h3>
<p>30 نونبر: رحلة AT200، الدار البيضاء محمد الخامس، المحطة 1، 14:50 ← مطار جون إف كينيدي 17:55.</p>
<p>11 دجنبر: رحلة AT201، مطار جون إف كينيدي، المحطة 1، 20:00 ← الدار البيضاء محمد الخامس، المحطة 2، 12 دجنبر 07:50.</p>
<small>يُستحسن الحضور إلى المطار ثلاث ساعات قبل الإقلاع. حقيبة مسجّلة واحدة حتى 23 كلغ وقطعة يدوية واحدة حتى 10 كلغ لكل مسافر، بحسب ملخص التذكرة.</small>
</article>
<article><h3>الإقامة</h3>
<p>Element New York Times Square West — 311 West 39th Street، نيويورك 10018. من 30 نونبر (تسجيل الوصول من 15:00) إلى 7 دجنبر (المغادرة حتى 12:00). الإفطار مشمول. تأمين الغرفة 250 دولاراً على البطاقة. هاتف الفندق: +1 212-643-0770. لا تستعملا حجزاً مباشراً سابقاً أُلغي في 7 نونبر.</p>
${map('Element New York Times Square West 311 West 39th Street')}
<p>Embassy Suites by Hilton Washington DC Convention Center — من 7 إلى 11 دجنبر (أربع ليالٍ). الحجز مؤكد.</p><p>900 10th Street NW, Washington, DC 20001. هاتف +1 202-739-2001. تسجيل الوصول من 16:00، والمغادرة حتى 11:00.</p>${map('Embassy Suites Washington DC Convention Center 900 10th Street NW')}<p>يوجد طلب ترقية معلّق؛ يُحسب فقط إذا قُبل. لا يُعرض هنا رقم تأكيد.</p>
</article>
<article><h3>مواعيد الزيارات</h3>
<p>1 دجنبر: الأمم المتحدة بالفرنسية 10:15؛ الوصول 09:15.</p>
<p>1 دجنبر: SUMMIT One Vanderbilt الساعة 17:00.</p>
<p>2 دجنبر: تمثال الحرية (القاعدة)، التفتيش 09:30. بعد الظهر حرّان.</p>
<p>3 دجنبر: Independence Hall عند 14:40.</p>
<p>8 دجنبر: مكتبة الكونغرس، مبنى توماس جيفرسون، الساعة 15:00.</p>
<p>10 دجنبر: نصب واشنطن الساعة 11:30.</p>
<p>زيارة داخل مبنى الكابيتول غير محجوزة.</p>
</article>
<article><h3>Amtrak</h3>
<span class="badge">القطارات الأربعة محجوزة · مقعدان Coach في كل رحلة</span>
<p>3 دجنبر: قطار 141، Moynihan Train Hall بنيويورك 08:23 ← Philadelphia 30th St 09:47.</p>
<p>3 دجنبر: قطار 654، Philadelphia 30th St 18:50 ← نيويورك 20:12.</p>
<p>7 دجنبر: قطار 183، نيويورك 07:25 ← Washington Union Station 11:04.</p>
<p>11 دجنبر: قطار 112، Washington Union Station 07:45 ← نيويورك 11:14.</p>
<small>كل الأوقات بتوقيت نيويورك وواشنطن (EST). أرقام القطارات ليست أرقام حجوزات؛ هذا الملخص لا يعوّض التذكرة.</small>
</article>`;

const arrivalChecks=[
['الجوازان، والتأشيرة فيهما سارية'],
['تذكرة الذهاب والعودة'],
['حجوزات الفنادق مع العناوين'],
['تذاكر القطار وبرنامج الرحلة باختصار'],
['الإذن بمغادرة التراب الوطني، وقرار العطلة'],
['شهادة عمل الزوج، وشهادة عمل الزوجة، ونسخة من قرار الاستيداع إن وُجدت'],
['كشف حساب بنكي حديث مختوم'],
['عقد الزواج بالفرنسية (لا يحتاج ترجمة)'],
['وصل صرف الدولارات'],
['رقم هاتف وعنوان أول فندق'],
['نسخة من كل شيء على الهاتف أيضاً، والوثائق الورقية في اليد لا في الحقيبة المشحونة']
];
let arrivalSaved={};try{arrivalSaved=JSON.parse(localStorage.getItem('trip-arrival-checks-v1')||'{}')}catch{}
document.getElementById('arrival').innerHTML=`
<h2>عند الوصول إلى المطار</h2>
<p class="muted">اذهبا معاً إلى الشباك نفسه. الأزواج يتقدمون معاً عادة. أجيبا بإيجاز وصدق، ولتكن الأجوبة متطابقة.</p>
<article><h3>قائمة الوثائق</h3><p class="muted">ضابط الحدود يقرر الدخول بنفسه، والتأشيرة وحدها لا تضمنه. ضع علامة هنا على هذا الهاتف فقط.</p><div id="arrival-checks"></div></article>
<article><h3>أسئلة شائعة وجواب مختصر</h3>
<div class="qa"><p><strong>What is the purpose of your visit?</strong><br>Tourism. We are visiting New York, Philadelphia and Washington.</p></div>
<div class="qa"><p><strong>How long are you planning to stay?</strong><br>About 12 days. We fly back to Morocco on December 11.</p></div>
<div class="qa"><p><strong>Where will you be staying?</strong><br>At the Element hotel in New York, 311 West 39th Street, then Embassy Suites Washington DC Convention Center, 900 10th Street NW. Philadelphia is a day trip by train.</p></div>
<div class="qa"><p><strong>What do you do for a living?</strong><br>I work for the Ministry of Interior, in territorial administration. My wife is also a civil servant, currently on leave.</p></div>
<div class="qa"><p><strong>Do you have children? Who is taking care of them?</strong><br>Yes, we have three children, aged 13, 12 and 3. They are staying with their aunt.</p></div>
<div class="qa"><p><strong>Have you been to the United States before?</strong><br>No, this is our first visit.</p></div>
<div class="qa"><p><strong>Why didn't you travel in February?</strong><br>Our leave was suspended because of the elections, so we postponed the trip.</p></div>
<div class="qa"><p><strong>How much cash are you carrying?</strong><br>About 100 to 200 dollars, and we have bank cards.</p></div>
<p class="note">إن لم تفهم الزوجة السؤال: «Sorry, I speak Arabic and French. Can you repeat, please?» أو «Interpreter, please.» طلب مترجم أمر عادي.</p>
<p class="muted">ملفّا الحوار الكامل للزوج والزوجة قابلان للطباعة خارج هذا الدليل العام.</p>
</article>`;
document.getElementById('arrival-checks').innerHTML=arrivalChecks.map(([t],i)=>`<label class="check"><input type="checkbox" data-arrival="${i}" ${arrivalSaved[i]?'checked':''}><span>${t}</span></label>`).join('');
document.querySelectorAll('#arrival-checks input').forEach(el=>el.addEventListener('change',()=>{arrivalSaved[el.dataset.arrival]=el.checked;try{localStorage.setItem('trip-arrival-checks-v1',JSON.stringify(arrivalSaved))}catch{}}));

const reminders=[
['27 نونبر','آخر مهلة للإلغاء المجاني لفندق Element','راجعا ساعة الإغلاق والشروط في الحجز الأصلي.'],
['قبل السفر','إبلاغ فندق Element بتأخر الوصول','الرحلة تهبط في نيويورك 17:55؛ الوصول إلى الفندق سيكون بعد 18:00. الفندق قد يلغي الحجز إن لم يُبلَّغ.'],
['قبل السفر','شراء محوّل للمقابس الأمريكية',''],
['29 نونبر','تسجيل الوصول عبر الإنترنت لرحلة الذهاب','تحقّقا من نافذة التسجيل لدى الشركة.'],
['1 دجنبر','Jersey Gardens','يلزم مراجعة الموعد لتعارضه المحتمل مع برنامج الأمم المتحدة وSUMMIT.'],
['6 دجنبر','تعديل أو إلغاء Embassy Suites قبل 24 ساعة من الوصول','الوصول يوم 7 دجنبر؛ راجعا الساعة في الحجز الأصلي.'],
['10 أو 11 دجنبر','تسجيل الوصول عبر الإنترنت لرحلة العودة','تحقّقا من نافذة التسجيل لدى الشركة.']
];
let saved={};try{saved=JSON.parse(localStorage.getItem('trip-checks-v1')||'{}')}catch{}
document.getElementById('checks').innerHTML=reminders.map(([d,t,n],i)=>`<label class="check"><input type="checkbox" data-id="${i}" ${saved[i]?'checked':''}><span><strong>${d}</strong><br>${t}<small>${n}</small></span></label>`).join('');
document.querySelectorAll('#checks input').forEach(el=>el.addEventListener('change',()=>{saved[el.dataset.id]=el.checked;try{localStorage.setItem('trip-checks-v1',JSON.stringify(saved))}catch{}}));
const tabs=[...document.querySelectorAll('[role=tab]')];
function show(tab){tabs.forEach(b=>{const selected=b===tab;b.setAttribute('aria-selected',selected);b.tabIndex=selected?0:-1;document.getElementById(b.dataset.tab).hidden=!selected;});}
tabs.forEach((b,i)=>{b.addEventListener('click',()=>show(b));b.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const j=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowLeft'?1:-1)+tabs.length)%tabs.length;show(tabs[j]);tabs[j].focus();});});
let installEvent;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e;document.getElementById('install').hidden=false});document.getElementById('install').onclick=async()=>{if(installEvent){await installEvent.prompt();installEvent=null;document.getElementById('install').hidden=true}};
const connection=document.getElementById('connection');let offlineReady=false;function status(){connection.textContent=!navigator.onLine?(offlineReady?'بدون إنترنت · الدليل محفوظ على الهاتف':'بدون إنترنت'):(offlineReady?'جاهز للاستخدام بدون إنترنت ✓':'متصل · جارٍ حفظ الدليل…');}window.addEventListener('online',status);window.addEventListener('offline',status);
if('serviceWorker' in navigator){navigator.serviceWorker.addEventListener('message',e=>{if(e.data==='OFFLINE_READY'){offlineReady=true;status()}});navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(()=>{offlineReady=true;status()}).catch(()=>{connection.textContent='متصل · لم تُحفظ نسخة بدون إنترنت؛ أعيدا فتح الدليل.'})}else{connection.textContent='هذا المتصفح لا يدعم الحفظ بدون إنترنت.'}
