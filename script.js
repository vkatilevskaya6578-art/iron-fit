const toggle=document.querySelector('.nav-toggle');
const menu=document.querySelector('#menu');
toggle.addEventListener('click',()=>{
  const open=menu.classList.toggle('open');
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');
  toggle.textContent=open?'×':'☰';
});
menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  menu.classList.remove('open');
  toggle.setAttribute('aria-expanded','false');
  toggle.setAttribute('aria-label','Открыть меню');
  toggle.textContent='☰';
}));
const prices={start:2490,pro:3990,max:5990};
const plan=document.querySelector('#plan');
const months=document.querySelector('#months');
const total=document.querySelector('#total');
function calculate(){
  const n=Number(months.value);
  const discount=n===6?.15:n===3?.10:0;
  total.textContent=Math.round(prices[plan.value]*n*(1-discount)).toLocaleString('ru-RU')+' ₽';
}
plan.addEventListener('change',calculate);
months.addEventListener('change',calculate);
document.querySelectorAll('.choose').forEach(button=>button.addEventListener('click',()=>{
  plan.value=button.dataset.plan;
  calculate();
  document.querySelector('#calculator').scrollIntoView({block:'center'});
}));
calculate();
const form=document.querySelector('#booking');
const dateField=form.elements.date;
const now=new Date();
const today=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
dateField.min=today;
form.addEventListener('submit',event=>{
  event.preventDefault();
  if(!form.reportValidity())return;
  document.querySelector('#status').textContent='Проверка успешна! Данные не отправлены — это демонстрационная форма.';
});
