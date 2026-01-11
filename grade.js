const student=[{Name:"Alice",Grade:70},
    {Name:"Bob",Grade:40},
    {Name:"Adheesh",Grade:99},
    {Name:"Abin",Grade:70},
    {Name:"Alexa",Grade:30},
    {Name:"Brian",Grade:90},
    {Name:"Babs",Grade:58},
    {Name:"Zen",Grade:60},
    {Name:"Adam",Grade:80}
]
function render(students)
{ 
    
    const table = document.getElementById("table");
  table.innerHTML = "";
  table.innerHTML+=`<thead>
        <th>Name</th>
        <th>Grade</th>
        <th>Status</th>
        </thead>`

       let Status
     students.forEach((s)=>{
    
    if(s.Grade>50){
        Status="Pass"

     } 
     else
        Status="Fail"
    table.innerHTML+=`
    <tr>
        <td>${s.Name}</td>
        <td>${s.Grade}</td>
        <td>${Status}</td>
    </tr>`
   
})

}
function showAll(){
    render(student)

}
function showPassed(){
    const student1=student.filter(s => s.Grade>50)
    render(student1)

}
function showFailed(){
    const student1=student.filter(s => s.Grade<50)
    render(student1)

}


// student.forEach((s)=>{
    
//     if(s.Grade>50){
//         Status="Pass"

//      } 
//      else
//         Status="Fail"
//     document.getElementById("table-body").innerHTML+=`
//     <tr>
//         <td>${s.Name}</td>
//         <td>${s.Grade}</td>
//         <td>${Status}</td>
//     </tr>`
   
// })

// document.addEventListener(function pass(){
// const student1=student.filter(s => s.Grade>50)

// student1.forEach(s=>{
//      document.getElementById("table-body").innerHTML+=`
//     <tr>
//         <td>${s.Name}</td>
//         <td>${s.Grade}</td>
//         <td>Pass</td>
//     </tr>`

   

// })
// }