let username;   
    document.getElementById("button").onclick = function(){
        username =  document.getElementById("nametext").value;
        document.getElementById("hey1").textContent =  `Hello ${username}!!!!!!!!!!!`


    }