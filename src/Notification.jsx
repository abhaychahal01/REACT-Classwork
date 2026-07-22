export const Notification = ({unreadCount}) =>{
    return(
        <div>
        <button>🔔Notification</button>
        {unreadCount > 0 && <span>{unreadCount}</span>}
        </div>
    )
}