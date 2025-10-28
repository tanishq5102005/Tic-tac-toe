const cell=document.querySelectorAll('.cell');
let PlayerX=true;

cell.forEach(cell=>{

    cell.addEventListener('click',()=>{

    if (cell.innerText !== "") return;
    if(PlayerX)
    {
        cell.innerText="X";
    }
    else
    {
        cell.innerText="0";
    }

     cell.style.pointerEvents = "none";
    PlayerX=!PlayerX;

    HasPlayerWon();

})
})

function HasPlayerWon(){
    
    let cell1=document.getElementById("cell1");
    let cell2=document.getElementById("cell2");
    let cell3=document.getElementById("cell3");
    let cell4=document.getElementById("cell4");
    let cell5=document.getElementById("cell5");
    let cell6=document.getElementById("cell6");
    let cell7=document.getElementById("cell7");
    let cell8=document.getElementById("cell8");
    let cell9=document.getElementById("cell9");

    //Nested Array:-
    const combos=[[cell1,cell2,cell3],
                 [cell4,cell5,cell6],
                 [cell7,cell8,cell9],
                 [cell1,cell4,cell7],
                 [cell2,cell5,cell8],
                 [cell3,cell6,cell9],
                 [cell1,cell5,cell9],
                 [cell3,cell5,cell7]];

    for(let i of combos)
    {
        const[a,b,c]=i;

        if(a.innerText!=="" && a.innerText===b.innerText && b.innerText===c.innerText)
        {
              a.classList.add("win");
              b.classList.add("win");
              c.classList.add("win");
              document.getElementById("msg").innerHTML=`<pre>  Hurray, Player :${a.innerText}  wins 🥳</pre>`;
              let btnReset=document.createElement("button");
              btnReset.textContent="Reset";
              btnReset.style.backgroundColor="rgba(212, 249, 251, 1)";
              btnReset.style.color="rgba(65, 63, 63, 1)";
              btnReset.style.padding="12px";
              btnReset.style.borderRadius="5px";
              btnReset.style.border="none";
              btnReset.style.width="100px";
              btnReset.style.fontSize="23px";
              btnReset.style.marginLeft = "180px"; 

             

              btnReset.addEventListener("click",function(){
                document.querySelectorAll('.cell').forEach(cell=>{
                    cell.innerText="";
                    cell.style.pointerEvents="auto";//enables cells
                    cell.classList.remove("win");//Removes class when reset
                });
                
                document.getElementById("msg").innerHTML="";
              });
               document.getElementById("msg").appendChild(btnReset);
               return true;
        }
        // else
        // {
        //     document.getElementById("msg").innerHTML=`<pre> Retry !!!</pre>`;
            
        // }
    }
    
    // After the for-loop ends (no one has won)
let allFilled = [...document.querySelectorAll('.cell')].every(cell => cell.innerText !== "");
if (allFilled) {
  document.getElementById("msg").innerHTML = `<pre> It's a Tie! 😅</pre>`;
  let btnReset = document.createElement("button");
  btnReset.textContent = "Reset";
  btnReset.style.backgroundColor = "rgba(212, 249, 251, 1)";
  btnReset.style.color = "rgba(65, 63, 63, 1)";
  btnReset.style.padding = "12px";
  btnReset.style.borderRadius = "5px";
  btnReset.style.border = "none";
  btnReset.style.width = "100px";
  btnReset.style.fontSize = "23px";
  btnReset.style.marginLeft = "140px";

  btnReset.addEventListener("click", function() {
    document.querySelectorAll('.cell').forEach(cell => {
      cell.innerText = "";
      cell.style.pointerEvents = "auto";
      cell.classList.remove("win");//Removes class when reset

    });
    document.getElementById("msg").innerHTML = "";
  });

  document.getElementById("msg").appendChild(btnReset);
}


}

