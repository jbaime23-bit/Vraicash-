const APK_DOWNLOAD_URL='https://github.com/jbaime23-bit/Vraicash-/releases/download/V1.0/Vraicash.apk';
document.querySelectorAll('a[href*="github.com/jbaime23-bit/Vraicash-/releases/"]').forEach(link=>{link.href=APK_DOWNLOAD_URL});

const countries=[
 {name:'Burkina Faso',flag:'🇧🇫',operators:['Orange Money','Moov Money']},
 {name:'Côte d’Ivoire',flag:'🇨🇮',operators:['Orange Money','Moov Money','Wave','MTN MoMo']},
 {name:'Sénégal',flag:'🇸🇳',operators:['Orange Money','Wave','Free Money']},
 {name:'Mali',flag:'🇲🇱',operators:['Orange Money','Moov Money']},
 {name:'Bénin',flag:'🇧🇯',operators:['MTN MoMo','Moov Money']},
 {name:'Togo',flag:'🇹🇬',operators:['Mixx / TMoney','Flooz']},
 {name:'Niger',flag:'🇳🇪',operators:['Airtel Money','Moov Money']},
 {name:'Guinée-Bissau',flag:'🇬🇼',operators:['Orange Money','MTN MoMo']}
];
const select=document.querySelector('#country');
const output=document.querySelector('#operators');
if(select&&output){
 countries.forEach(({name,flag})=>{const option=document.createElement('option');option.value=name;option.textContent=`${flag} ${name}`;select.append(option)});
 const render=()=>{const country=countries.find(item=>item.name===select.value)||countries[0];output.replaceChildren(...country.operators.map(name=>{const chip=document.createElement('span');chip.textContent=name;return chip}))};
 select.addEventListener('change',render);render();
}
