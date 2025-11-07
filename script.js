
console.log("starting");
let textArea = document.getElementById("txtarea");
let content = document.getElementById("txtarea").value;
let sidePanel = document.querySelector(".side_p");
let highlights = document.getElementById("highlights");
let length = document.getElementById("length");
let output = document.querySelector("output");
let chCount = document.querySelector("#ch_count");
let wrdCount = document.querySelector("#wrd_count");
let senCount = document.querySelector("#sen_count");
let spans = [];
let css = document.createElement('style');
document.head.appendChild(css);
sidePanel.innerHTML = "";

let occurrences;

let characters = 0;
let wrds = 0;
let sentences = 0;



 function count (content) {
   characters = content.length;
   wrds = 0; sentences = 0;

    let words = {};

   

for ( let w=0; w<=content.length; w++) {
    let word = "";
    let i = w;
     
        

    while( !([" ","!",".","'","(",")","?",",","\n"].includes(content[i])) && i < content.length) {

      if(content[i+1] == " ") {
              wrds++;
     }
     else if(content[i+1] == ".") {
            sentences++;
     }
      
     word += content[i];
        i++;
    }
    if(content[i+1] == " ") {
              wrds++;
     }
    word = word.toLowerCase();
    if(!words[word]) {
      if(word.length >= length.value)
        words[word] = { l:word.length,n:1,o:[w,w+word.length] };
    }
    else {
        words[word].n++;
        words[word].o.push(w);
        // console.log("w and word.l", w, words[word].l);
        words[word].o.push(w+word.length);
    }
    w = i;
}

// console.log(words);
return words;

// results = { the: { l: 3, o: [ 0, 10, 20 ] }, great: { l: 5, o: [ 4, 14, 24 ] } }
    
}

const hsl = (n,noOfDupes) => {
         let hue = Math.floor((360/noOfDupes)*n);
        //  while (hue > 350)
        //  hue = hue<350?hue:((hue/350)+n);
        // console.log(hue, noOfDupes,n);
         return `hsl(${hue},50%,40%)`;
}

 function colorize (occurs) {

    content = document.getElementById("txtarea").value;
    highlights.textContent = content; 
    let body = "";
    let html;
    let w;


    
     for ( let occ = 1; occ < occurs.length; occ++) {

      // if(occurs[0] != 0) {
      //   w = content.substring(0,occurs[0]);
      //       html = w;
      //       body += html;
      // } [ 0, 0, 3, 7, 9]
           
        if(occ%2 == 0) {
        
            w = content.substring(occurs[occ-1],occurs[occ]);
         html = `<span id="w-${w.toLowerCase()}">${w}</span>`;

        }
        else {
             w = content.substring(occurs[occ-1],occurs[occ]);
            html = w;
        }
        // console.log(w,html, occ, occurs[occ-1], occurs[occ]);

         body += html;


     }

     highlights.innerHTML = body;
    //  console.log(body);
       
   

}
 





 function list (duplicates, minLength = length.value,occurs) {
    // let keys = Object.keys(results);

  

    
    for( let key in duplicates) {
        let word = duplicates[key].word;
        let hslv = hsl(key,duplicates.length);
        if((duplicates[key].n > 1) && (duplicates[key].l >= minLength)) {
        let wordElem = `<div  class="word"><span id="w-${word}"><span>${duplicates[key].n}</span>${duplicates[key].word}</span> </div>`;
        css.textContent += `#w-${word} { background-color: ${hslv}; box-shadow: 0 0 0 2px ${hslv}; }`;
        sidePanel.innerHTML += wordElem;
        }
    }

      colorize(occurs);

  

}



 function update (content) {

let results =  count(content);

results = Object.entries(results).map(([word,info]) => ({word, ...info})).sort((a,b) => b.n - a.n);
let duplicates = results.filter(word => word.n>1);
 duplicates.push({l:0,n:0,o:[0]});
occurrences = duplicates.map(obj => obj.o).flat().sort((a,b) => a - b);
occurrences.push(content.length);
// console.log("just before list func",occurrences);
 list(duplicates,length.value,occurrences);
 

}

function contentInfo()  {
  
  chCount.textContent = characters;
  wrdCount.textContent = wrds;
  senCount.textContent = sentences;

}


// main code ahead..


textArea.addEventListener("scroll", event => {
  highlights.scrollTop = event.target.scrollTop;
});


function handleChange() {

    

      content = document.getElementById("txtarea").value;
      length = document.getElementById("length");
      highlights.textContent = content;
      css.textContent = "";
     
    // let pos = saveCaretPosition(textArea);
    sidePanel.innerHTML = "";
    update(content);

      contentInfo();

     spans = document.querySelectorAll("span");
   
    

    spans.forEach(span => {
  span.addEventListener("click", () => {

    // console.log("span clicked");
    if (!span.id) return;

    

    let current = span.getAttribute("check");

    if (current == "0") {
      span.setAttribute("check", "1");
      span.style.backgroundColor = ""
      hide(span.id,"show");
    } else {
      span.setAttribute("check", "0");
      span.style.backgroundColor = "transparent";
      hide(span.id,"hide");
    }
  });
});

}

    


textArea.addEventListener("input",
   handleChange);

length.addEventListener("input", () => {
  handleChange();
  output.textContent = length.value;

});


function hide(id,action = "show") {
    // console.log(id);
    let idd = `#${id}`;
    let allIds = document.querySelectorAll(idd);
    // console.log(allIds);
    allIds.forEach(id => {
        if(action == "hide")
          id.style.backgroundColor = "transparent";
        else
            id.style.backgroundColor = "";
    });
}












