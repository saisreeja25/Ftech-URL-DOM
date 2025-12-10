async function getData() {
    try{
        let res=await fetch("https://fakestoreapi.com/products")
        if(!res.ok){
            throw new Error("Something went wrong");
            
        }
        let data=await res.json();
        fetchData(data)
        
    }
        catch(error){
            console.log(error.message);
            

        }
}

function fetchData(data){
    let conatiner=document.getElementById("main")

    data.forEach( obj=> {
        let child=document.createElement("div");
        child.innerHTML=`
        <h3> Id: ${obj.id} </h3>
        <p> <b>title</b> : ${obj.title}</p>
          <h3> category:${obj.category}</h3>
          <p> Price: ${obj.price}</p>
        <img src=${obj.image}>
      
         ` ;
         conatiner.appendChild(child);
    });






}








getData()
    
