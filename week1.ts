let stud1:string="harshi";
const id:number=50; 
let grade:any="A";
console.log("studentNmae:"+stud1);
console.log("id:"+id);
if(grade=="A")
    console.log("excellent");
if(grade=="B")
    console.log("good");
if(grade=="F")
    console.log("fail");
//parameters
function welcom(nam:string):string{
return nam;
}
function locat(city:string):string{
return city;
}
console.log(welcom("harshi")+":"+locat("hyderabad"));
