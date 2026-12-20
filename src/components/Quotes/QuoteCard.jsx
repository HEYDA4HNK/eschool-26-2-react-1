
export const QuoteCard = ({quote}) => {
    return (
        <div className="quote__card">
            <span><b>Автор:</b><br/> {quote.author}</span>
            <span><b>Категории:</b><br/> {quote.categories.join(" / ")}</span>
            <span className="quote__concrete-quote"><b>Цитата:</b><br/> {quote.quote}</span>
            
        </div>
    );
}