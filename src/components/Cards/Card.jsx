
export const Card = ({title, description, children, color}) => {
    return <div className="card" style={{background: color}}>
        <h3>{title}</h3>
        <span>{description}</span>
        {children}
    </div>
}