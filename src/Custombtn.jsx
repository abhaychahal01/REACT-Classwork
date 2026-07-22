// export const Custombtn=()=>{
//     const Like=()=>{
//         alert("Like");
//     };
//     const Subscribe = ()=>{
//         alert("Subscribe");
//     };

//     return(
//         <div>
//             <button onClick={Like}>Like</button><br></br>
//             <button onClick={Subscribe}>Subscribe</button>
//         </div>
//     );


// };

export const Custombtn = ({ text }) => {
    const handleClicker = () => {
        alert(`You clicked ${text} button`);
    };

    return (
        <>
            <button onClick={handleClicker}>{text}</button>
        </>
    );
};