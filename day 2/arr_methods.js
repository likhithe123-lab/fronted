const tasks =[
    {id:1,title:"task1",done:false},
    {id:2,title:"task2",done:true},
    {id:3,title:"task3",done:false},
    {id:4,title:"task4",done:true}
]
const n_tasks=tasks.map((t)=>{
    return t.title;
})
console.log(tasks);
console.log(n_tasks);
const done_tasks=tasks.filter((t)=>t.done==true);
console.log(done_tasks);
const find_task=tasks.find((t)=>t.id==2);
console.log(find_task);
