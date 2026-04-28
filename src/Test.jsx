function Test(){
    const user ={name:"rahul",age:21,phone:"99999999999",email:"rahul@gmail.com"};
    var{name,age,phone,email}=user;
    var show=()=>{
        alert("hello");
    }
    const handleChange=(event)=>{
        console.log(event.target.value);
    }

    return(<>
        <h3>{user.name} ----- {user.age}</h3>
        <button on onClick={show}>click me</button>
        <button onClick={()=>alert("hello world")} style={{justifyContent:"center",width:"100px"}}>click me</button>
        <input id="uname" onChange={handleChange}/>
     </>)
    
}
export default Test;