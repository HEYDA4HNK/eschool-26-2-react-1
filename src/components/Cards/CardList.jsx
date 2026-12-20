import { Card } from "./Card"

export const CardList = ({cards}) => {
    return (
        <ul className="card-list">
            {cards.map((x, index) => <li key={index}><Card title={x.title} description={x.description} color={x.color}>{x.childs}</Card></li>)}
        </ul>
        
    )
}