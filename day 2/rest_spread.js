const marks=[10,20,30,40,50,60,70];
const [m1,m2,...mn]=marks;
console.log(`${m1},${m2}`);
console.log(`${mn}`);
console.log(`${typeof m1}`);
console.log(`${typeof mn}`);
console.log(`${typeof null}`);
console.log(`${typeof marks}`);
const n_marks=[...marks];
console.log(marks);
console.log(n_marks);
// adding, upadte, delete
const tasks = [
  { id: 1, title: "Task1", done: false },
  { id: 2, title: "Task2", done: true },
  { id: 3, title: "Task3", done: false },
  { id: 4, title: "Task4", done: true },
];
//adding
const new_tasks = [
  ...tasks,
  {
    id: 5,
    title: "Task5",
    done: false,
  },
];
console.log(new_tasks);


//delete
const filter_tasks = tasks.filter((t) => t.id !== 2);
console.log(filter_tasks);


//upadte
const updted = tasks.map((t) =>
    (
        t.id == 3 ? { ...t, done: true } : t
    ));
console.log(updted);


