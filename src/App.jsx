
import { useEffect } from 'react';
import { useState } from 'react'; 
import useLocalStorageState from './custom';

 

function App() { 

 const [username, setUsername] = useLocalStorageState('username', '');

 const handleUsernameChange = (event) => { 

   setUsername(event.target.value);

 useEffect(() => {
  localStorage.setItem('username', username); 
  console.log('This username has been saved:', username);
 }, [username]);
 
 useLocalStorageState('username', username);
}; 

 

 return ( 

   <div> 

     <h1>Welcome!</h1> 

     <InputWithLabel 

       id="username" 

       value={username} 

       onInputChange={handleUsernameChange} 

     > 

       Username: 

     </InputWithLabel> 

     <p>Hello, {username || 'Guest'}!</p> 

   </div> 

 ); 

} 

 

function InputWithLabel(props) { 

 return ( 

   <> 

     <label htmlFor={props.id}>{props.children}</label> 

     <input 

       id={props.id} 

       type="text" 

       value={props.value} 

       onChange={props.onInputChange} 

     /> 

   </> 

 ); 

} 


export default App; 

 