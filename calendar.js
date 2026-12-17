const PE=(()=>{
 const months=['Зима','Весна','Лето','Осень'],pictures=['house.png','spring.png','summer.png','autumn.png']
 const base=[[0,8,9,10,11,1,7,2,5,4,6],[3,2,5,4,1,0,7,6],[4,3,2,5,1,6,0,7],[6,0,2,7,1,3,5,4]]
 const key='pe-seasons-v1',names=['Обогрев кровли и водостоков','Аварийный электрик','Устранение протечек мягкой кровли','Дренаж участка','Бетонная площадка','Гидроизоляция фундамента','Освещение участка','Обогрев водопровода','Очистка крыши от снега','Удаление наледи и сосулек','Расчистка участка от снега','Погрузка и вывоз снега']
 function normalize(raw){
 const start=Number(raw?.start)
 return {start:months[start]?start:0,sets:base.map((ids,i)=>{
 const saved=raw?.sets?.[i],valid=Array.isArray(saved)?[...new Set(saved.filter(id=>ids.includes(id)))]:[]
 return valid.length?valid:ids.slice()
 })}
 }
 function read(){let raw=window.peSettings
 if(!raw)try{raw=JSON.parse(localStorage.getItem(key))}catch{}
 return normalize(raw)}
 return {months,pictures,base,names,read,key}
})()
