// export const UserInfo = ({username,age,isActive,hobbies,detail})=>{
//     return(
//         <>
//         <h2>Username: {username}</h2>
//         <h2>Status: {isActive?"Online":"Offline"}</h2>
//         <h2>Age: {age}</h2>
//         <h2>hobbies: {hobbies}</h2>
//         <h2>Detail: {detail.city}{detail.email}</h2>


//         </>
//     )
// }
import { UserCard } from "./UserCard";

export const UserInfo = (props) => {
    return <UserCard {...props} />;
};