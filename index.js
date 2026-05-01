const add = document.querySelector(`#add`);
const sub = document.querySelector(`#subtract`);
const mainDiv = document.querySelector(`#main`);
const clearBtn = document.querySelector(`#clear`);
let count = 0;
let ids = [];
var GET = {};
var SET = {};
var CLEAR = false

alert("Press the 'clear all data' then subtract to remove a card from the local storage permanently \n hope u enjoy :D (this site is Prefered on a PC,or rotate your smaller device)")

function randomNum(min, max) {
  let min2 = Math.ceil(min);
  let max2 = Math.floor(max);
  let main = Math.floor(Math.random() * (max2 - min2 + 1)) + min2;
  return main;
}

function randomBackColour() {
  let h = Math.round(Math.random() * 360);
  let s = randomNum(95, 100);
  let l = randomNum(60, 70);
  
  // FIXED: The word 'hsl' is now part of the string
  return `hsl(${h}, ${s}%, ${l}%)`;
}

setInterval(() => {
  document.body.style.backgroundColor = randomBackColour();
}, 2000);


//helper functions start from here \|

 create=(txt1,txt2,id)=>{
    console.log(count)
count++;
let d = document.createElement('div');
let input1 = document.createElement('input');
let input2 = document.createElement('textarea');
input1.type="text";
input1.maxLength=50;
if(txt2){input2.value=txt2.toString()}
else{input2.placeholder="start writing something :D"};

if(txt1){input1.value=txt1.toString()}
else{input1.placeholder="Topic of discussion today?"};

input1.classList.add("input1");
input2.classList.add('input2');

if(ids.length>=1){id = (ids[ids.length-1]+1);}
else{id = count;}
d.id=id??count;

ids.push(d.id);
d.classList.add("card");
d.appendChild(input1);
d.appendChild(input2);
mainDiv.appendChild(d);
}


destroy = () => {
let last = ids[ids.length-1];

if(last !== undefined){
let last2 = document.getElementById(last)
if(last2) last2.remove();
ids.pop()
}

else{alert("nothing to remove")}

}


async function storage () {
let store1 =[];
let store2 = [];
let idStore = [];

if(ids.length>=1){
for(let id of ids){
let parent = document.getElementById(id);
if (!parent) continue;
let txt = parent.firstElementChild.value;
let txt2 = parent.lastElementChild.value;
store1.push(txt);
store2.push(txt2);
idStore.push(id);
};
SET.idStore = idStore;
SET.store1 = store1;
SET.store2 = store2;
await localStorage.setItem("data",JSON.stringify(SET));
}

}

async function getStorage () {
let main = await localStorage.getItem("data");
GET = JSON.parse(main);

if(GET?.store1 && GET?.store2 && GET?.idStore){
    for(let i=0;i<GET.store1.length;i++){
    create(GET.store1[i],GET.store2[i],GET.idStore[i]);

    }
}

}




//event listeners start from here  \|
add.addEventListener('click',()=>{
    create("","",count);
});

sub.addEventListener('click',()=>{
destroy();

});

clearBtn.addEventListener('click',()=>{
    CLEAR = true;
localStorage.clear();

});

window.addEventListener('pageshow',()=>{
getStorage();

});

window.addEventListener('pagehide',()=>{
    if(CLEAR==false){
storage();
    } 
    else(alert("Your Data wont be stored if You reload"))
});

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
   // console.log('User left the tab. Saving data now just in case!');
    // Save to localStorage here
  }
  storage();
});