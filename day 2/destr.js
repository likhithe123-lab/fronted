const tasks ={id:1,title:"task1",done:false};
const {id,title,done}=tasks;
console.log(`${id},${title},${done}`);
//const {title,done}=tasks;
//console.log(`${title},${done}`);
//const marks=[10,20,30];
//const [mark1,mark2,mark3]=marks;
//console.log(`${mark1},${mark2},${mark3}`);
const marks=[10,20,30];
const [mark1,,mark3]=marks;
console.log(`${mark1},${mark3}`);
console.log(marks.length)
const display=({email,present})=>{
    console.log(`${email},${present}`);
}
display({name:"jagadish",email:"jagga@gmail.com",present:true});