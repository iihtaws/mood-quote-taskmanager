const input=document.getElementById('taskInput');
const button=document.getElementById('task');
const list=document.getElementById('taskList');
const clearButton=document.getElementById('clear');

button.addEventListener("click",()=>{
const task=input.value.trim();
if(task===""){
    alert("Enter a task");
    return;
}
const li=document.createElement('li');
li.textContent=task;
li.addEventListener("click",()=>{
    li.style.opacity="0.3";
    li.style.textDecoration="line-through";
});
list.appendChild(li);
input.value="";
});
clearButton.addEventListener("click",()=>{
    list.innerHTML="";
});
const moodselect=document.getElementById("mood");
const quoteDiv=document.getElementById("quote");
const quotes= {
    happy:"Live Today .Happiness grows when you share it",
    sad:"It is okay to feel heavy sometimes",
    angry: "Pause. Breathe. You do not have to react.",
    loved: "You are deeply cared for, even now.",
    motivated: "Small steps every day lead to big change."
};
moodselect.addEventListener("change",()=>{
    const selectedMood=moodselect.value;
    quotes[selectedMood];
    quoteDiv.textContent=quotes[selectedMood];

});
const musicDiv=document.getElementById("music");
const musicimg={
            happy:"happy.png",
            sad:"sad.png",
            angry:"angry.png",  
            loved:"loved.png",
            motivated:"motivate.png"
};
moodselect.addEventListener("change",()=>{
    const selectedMood=moodselect.value;
    musicDiv.style.backgroundImage=`url(${musicimg[selectedMood]})`;
});
function updateTimeAndDate(){
    const now=new Date();
    const hours=now.getHours().toString().padStart(2,'0');
    const minutes=now.getMinutes().toString().padStart(2,'0');
    const seconds=now.getSeconds().toString().padStart(2,'0');
    const clock=`${hours}:${minutes}:${seconds}`;
    document.getElementById("clock").textContent=clock;
    const options={weekday:'long',year:'numeric',month:'long',day:'numeric'};
    const date=now.toLocaleDateString(undefined,options);
    document.getElementById("date").textContent=date;
}
setInterval(updateTimeAndDate,1000);
updateTimeAndDate();
function saveTask(){
    const tasks=[];
    list.querySelectorAll('li').forEach(li=>{
        tasks.push(li.textContent);
    });
    JSON.stringify(tasks);
    localStorage.setItem('tasks',tasks);

}   
moodselect.addEventListener("change",saveTask);
button.addEventListener("click",saveTask);
clearButton.addEventListener("click",saveTask);
window.addEventListener("load",()=>{
    const savedTasks=localStorage.getItem('tasks'); 
    if(savedTasks){
        const tasksArray=savedTasks.split(',');
        tasksArray.forEach(taskText=>{
            const li=document.createElement('li');
            li.textContent=taskText;
            li.addEventListener("click",()=>{
                li.style.opacity="0.3";
                li.style.textDecoration="line-through";
            }); 
            list.appendChild(li);
            
        });
    }
});
input.addEventListener("keypress",(e)=>{
    if(e.key==="Enter"){
        button.click();
    }       
});
