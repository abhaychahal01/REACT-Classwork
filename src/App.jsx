import './App.css'
import Home from "./Home.jsx"
import { UserInfo } from './Userinfo.jsx'
import { UserCard } from './UserCard.jsx';
import {  Logged } from './Logged.jsx';
import { Notification } from './Notification.jsx';
import { ProductList } from './ProductList.jsx';
import { Custombtn } from './Custombtn.jsx';
import { Counter } from './Counter.jsx';


function App() {
  return (
    <>
    <Home/>
    <UserInfo username="Abhay" age={45} hobbies = {["Reading","music"]} detail = {{city:"Sambhal",email:"abhay123@.gmail"}}></UserInfo>
    <Logged username ="Admin" isLoggedIn={true}/>
    <Logged username ="Student" isLoggedIn={false}/>
    <Notification unreadCount={0}/>
    <Notification unreadCount={0}/>
    <ProductList/>
    <Custombtn text="Like"/>
    <Custombtn text="Subscribe"/>
    <Counter name=""/>
     
    </>
  )
}

export default App

