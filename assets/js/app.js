const cl=console.log;

let set=num=>{
	
	if(num<10){
	 return "0"+num;
	}
	else{
		return num;
	}
}

let digitalclockhandler=()=>{
	let d=new Date();
	
	let hr=d.getHours();
	let min=d.getMinutes();
	let sec=d.getSeconds();
	let session="am";
	
	if(hr>12){
		hr=hr-12;
		session="pm";
	}
	
	let result=`${set(hr)}:${set(min)}:${set(sec)}:${session}`;
	
	setTimeout(digitalclockhandler,1000);
document.getElementById("digitalclock").innerHTML=result;
}
digitalclockhandler();

 