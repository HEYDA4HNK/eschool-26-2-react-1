
export const OrderSummary = ({booksCount, total}) => {
    return (
        <div className="book-order__summary">
            <span>Всего книг: {booksCount}</span>
            <span>Цена: {total}</span>
        </div>
    )
}