// Links open only on a player's explicit click. No third-party scripts or embeds.
const developerLabels={
 ms:'Pembangun',es:'Desarrollador',ar:'المطوّر',pl:'Twórca',pt:'Desenvolvedor',uk:'Розробник',nl:'Ontwikkelaar',kk:'Әзірлеуші',ru:'Разработчик',th:'ผู้พัฒนา',vi:'Nhà phát triển',ja:'開発者',zh:'开发者',ta:'உருவாக்குநர்',sq:'Zhvilluesi',bs:'Autor',bg:'Разработчик',hr:'Autor',el:'Δημιουργός',mk:'Автор',ro:'Dezvoltator',sr:'Аутор',sl:'Razvijalec',ko:'개발자',de:'Entwickler',ga:'Forbróir',ka:'დეველოპერი',tr:'Geliştirici',fr:'Développeur',hi:'डेवलपर',bn:'ডেভেলপার',mr:'विकसक',te:'డెవలపర్',pa:'ਡਿਵੈਲਪਰ',ur:'ڈویلپر',ha:'Mai ƙirƙira',yo:'Olùdásílẹ̀',ig:'Onye mepụtara'
};
function developerPage(back=home){
 if(back===settings){previewSong=-1;pump()}
 const link=(href,name,handle)=>'<a href="'+href+'" target="_blank" rel="noopener noreferrer" title="'+href+'"><span><strong>'+name+'</strong><small>'+handle+'</small></span><svg aria-hidden="true" viewBox="0 0 20 20"><path d="M4 16 16 4M5 4h11v11"/></svg></a>';
 panel('Developer','<div class="pitPass" dir="ltr" translate="no"><h2>Hariz Khairi</h2><div class="pitLinks">'+
 link('https://www.linkedin.com/in/harizkhairi/','LinkedIn','in/harizkhairi')+
 link('https://github.com/harizkhairi','GitHub','@harizkhairi')+
 '</div><a class="pitSource" href="https://github.com/harizkhairi/gecko-racing" target="_blank" rel="noopener noreferrer">〈/〉 &nbsp; harizkhairi/gecko-racing ↗</a></div>',[[back===home?'Home':'Back',back,true]]);
}
