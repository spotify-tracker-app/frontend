import { Stack } from "expo-router";
import { useState } from "react";
import LogIn from "./login";


export default function RootLayout() {
  
  const [token, setToken] = useState();

  if(token){
    return (
    <Stack />
    );

  }else{
    return <LogIn/>
  }
    
   
  
}
