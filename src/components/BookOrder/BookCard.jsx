import { BookType } from "../Base/BookType";
import { CoverType } from "../Base/CoverType";


export const BookCard = ({book, onChange}) => {
    const incrementQty = () => onChange({qty: book.qty + 1})
    const decrementQty = () => onChange({qty: book.qty - 1})
    const changeBookType = () => onChange({type: book.type == BookType.Paper ? BookType.Ebook : BookType.Paper})
    const changeCoverType = () => onChange({cover: book.cover == CoverType.Hard ? CoverType.Soft : CoverType.Hard})
    return (
        <div className="book-card">
            <h3>{book.title}</h3>
            <span>Автор:<br/>{book.author}</span>
            <span>Цена: {book.price}</span>
            <div className="book-card__qty-controller">
                <button onClick={decrementQty}>-</button>
                <span>{book.qty}</span>
                <button onClick={incrementQty}>+</button>
            </div>
            <button onClick={changeBookType}>{book.type}</button>
            {book.type == BookType.Paper ? <button onClick={changeCoverType}>{book.cover}</button>: <></>}

        </div>
    );
};