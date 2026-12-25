{
/* أحكام النون الساكنة والتنوين: [الحكم، حروفه، الشرح، المثال، تنبيه] */
const R=[['إظهار حلقي','ءهعحغخ','تُنطق النون واضحة من غير غنة زائدة.','مِنْ خَوْفٍ',''],
['إدغام بغنة','ينمو','تدخل النون في الحرف التالي مع غنة بمقدار حركتين.','مَن يَقُولُ','يكون في كلمتين. فإن اجتمعا في كلمة واحدة أُظهرت النون، مثل: ﴿صِنْوَانٌ﴾ و﴿ٱلدُّنْيَا﴾.'],
['إدغام بغير غنة','لر','تدخل النون في الحرف التالي دخولًا كاملًا بلا غنة.','مِن رَّبِّهِمْ',''],
['إقلاب','ب','تُقلب النون ميمًا مخفاة مع الغنة.','مِن بَعْدِ',''],
['إخفاء حقيقي','صذثكجشقسدطزفتضظ','تُنطق النون بين الإظهار والإدغام مع الغنة.','أَنتُمْ','']];
const $=i=>document.getElementById('nw-'+i),ring=$('r');
const put=(list,r)=>list.forEach(([l,k],i)=>{const a=i/list.length*2*Math.PI-Math.PI/2,b=document.createElement('button');b.type='button';b.textContent=l;b.dataset.k=k;b.setAttribute('aria-label','حرف '+l);b.style.setProperty('--x',(-Math.cos(a)*r).toFixed(2));b.style.setProperty('--y',(Math.sin(a)*r).toFixed(2));b.onclick=()=>pick(l,k);ring.append(b)});
const all=k=>[...R[k][1]].map(l=>[l,k]);
function pick(l,k){ring.querySelectorAll('button').forEach(b=>{b.classList.toggle('on',b.dataset.k==k);b.setAttribute('aria-pressed',b.textContent===l)});
$('l').textContent=l;$('n').textContent=R[k][0];$('h').textContent=R[k][0];$('d').textContent=R[k][2];$('e').textContent='﴿'+R[k][3]+'﴾';$('s').textContent=[...R[k][1]].join(' ');$('x').textContent=R[k][4]}
put(all(4),43.5);put([0,1,2,3].flatMap(all),29.6);pick('ب',3);
/* إظهار رابط القسم الحالي في شريط التنقل */
const tab=()=>setTimeout(()=>{const a=document.querySelector('.toc a[aria-current]'),w=a&&a.parentNode;if(w){const x=a.getBoundingClientRect(),y=w.getBoundingClientRect();w.scrollLeft+=x.left+x.width/2-y.left-y.width/2}},60);
addEventListener('hashchange',tab);tab();
}
