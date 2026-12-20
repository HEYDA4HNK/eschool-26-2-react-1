import { useRef, useState } from "react"
import { CardList } from "./CardList";

const initialCards = [
  { id: 1, title: 'Солнечный свет', description: 'Доходит до Земли за 8 минут 20 секунд.' },
  { id: 2, title: 'Юпитер', description: 'В Юпитере поместилось бы больше 1300 Земель.' },
  { id: 3, title: 'Нейтронная звезда', description: 'Чайная ложка ее вещества весит миллиарды тонн.' },
];

export const CardsUncontrolled = () => {
    const [query, setQuery] = useState("");
    const inputRef = useRef(null);

    const resultCards = initialCards.filter(x => x.title.toLocaleLowerCase().includes(query.toLocaleLowerCase()) || x.description.toLocaleLowerCase().includes(query.toLocaleLowerCase()));

    const onChangeInput = (e) => {
        setQuery(e.target.value);
    }

    const onClearQuery = () => {
        setQuery("");
        inputRef.current.value = "";
        inputRef.current.focus();
    }

    return (
        <div className="cards">
            <h1>Неконтроллируемый инпут</h1>
            <div className="cards__input">
                <input onChange={onChangeInput} ref={inputRef}/>
                <button onClick={onClearQuery}>Очистить</button>
            </div>
            <CardList cards={resultCards}></CardList>
        </div>
    );
}