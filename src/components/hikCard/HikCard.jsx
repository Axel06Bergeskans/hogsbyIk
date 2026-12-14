import "../hikCard/hikCard.css"

export default function HikCard({children}){
    return(
        <div className="hikCard">
            {children}
        </div>
    )
}