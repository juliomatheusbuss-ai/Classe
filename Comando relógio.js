 let seg, min, hor

 
seg = 0;
min = 0;
hor = 0;

 function segundos(){
    seg++;
   
 }
  
 function minutos(){
    if(seg == 60){
      min++
      seg = 0;
    }
 }

  function horas(){
   
    if(min==60){
        hor++;
        min = 0
    }
  }
setInterval(() => {
    segundos();
    minutos();
    horas();
    console.log(`${hor.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}:${seg.toString().padStart(2, '0')}`);
  }, 1000);