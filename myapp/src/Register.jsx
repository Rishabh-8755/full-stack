import {useSate, useState} from "react";
function Register(){
    let [data,setdata]=useState([]);
    let submithandlee=(e)=>{
        e.preventDefault();
        let newuser={};
        for(let i of e.target){
            if(i.type!=="submit"){
                newuser[i.name]=i.value;

            }
        }
        console.log(newuser);
        setdata([...data,newuser]);
    }

    return (
        <form className ='register-form' onsubmit={submithandler}>
            <input value ={username} onChange={(e)}=>{
                setUsername(e.target.value)}
            } type='text />
            <input value={email} onChange={(e)}=>{
                setEmail(e.target.value)}
            } type='email' />
            <input value={password} onChange={(e)}=>{
                setPassword(e.target.value)}
            } type='password' />
            <input type='submit' value='register' />
        )</form>
    )

}