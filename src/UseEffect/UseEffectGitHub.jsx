import { useEffect, useState } from "react";

function UseEffectGtHub(){
var[result,setResult]=useState([]);
useEffect(()=>{loadUserData();})
var loadUserData=async()=>{
    var response=await fetch("https://api.github.com/users");
    var data=await response.json();
    setResult(data);
}
return(<>
<table>
    <thead>
        <tr>
            <th>User Id</th>
            <th>User Name</th>
            <th>User Image</th>
            <th>User Profile</th>
        </tr>
    </thead>
    <tbody>
        {
            result.map((user)=>{
                var{id,login,avatar_url,html_url}=user;

            return <tr>
                <td>{id}</td>
                <td>{login}</td>
                <td><img src={avatar_url} width="100px" height="100px"></img></td>
                <td><a href={html_url} rel="noreferer">Profile</a></td>
            </tr>
            })
        }
    </tbody>
</table>
</>)
}
export default UseEffectGitHub;
