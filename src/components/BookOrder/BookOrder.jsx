import { useEffect, useState } from "react"
import { BookCard } from "./BookCard";
import { DeliveryOptions } from "./DeliveryOptions";
import { GiftSection } from "./GiftSection";
import { OrderSummary } from "./OrderSummary";
import { DeliveryType } from "../Base/DeliveryType";
import { CoverType } from "../Base/CoverType";
import { BookType } from "../Base/BookType";
import { DeliveryPoints } from "../Base/DeliveryPoints";

const initialBooks = [
  { id: 1, title: 'Дюна', author: 'Фрэнк Герберт', price: 900, qty: 0, type: 'paper', cover: 'soft' },
  { id: 2, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', price: 400, qty: 0, type: 'ebook' },
  { id: 3, title: 'Атомные привычки', author: 'Джеймс Клир', price: 650, qty: 0, type: 'paper', cover: 'soft' },
  { id: 4, title: 'Красный смех', author: 'Леонид Андреев', price: 800, qty: 0, type: 'ebook' },
  { id: 5, title: 'Когда спящий проснётся', author: 'Герберт Уэллс', price: 720, qty: 0, type: 'ebook' },
  { id: 6, title: 'Как закалялась сталь', author: 'Николай Островский', price: 660, qty: 0, type: 'paper', cover: 'hard' },
];

const basePickupDelivery = {
    type: DeliveryType.Pickup,
    point: DeliveryPoints[0],
}

const baseCourierDelivery = {
    type: DeliveryType.Courier,
    address: "Тюмень, дом-10, кв 44",
    giftWrap: false
}

const initialGift = {
    isGift: false,
    giftNote: ""
};

const computeBookPrice = (book) => book.qty * (book.price + (book.cover == CoverType.Hard ? 200 : 0));

export const BookOrder = () => {
    const [books, setBooks] = useState(initialBooks);
    const [delivery, setDelivery] = useState(basePickupDelivery);
    const [gift, setGift] = useState(initialGift);
    const [sent, setSent] = useState(false);
    const [order, setOrder] = useState(false);

    useEffect(() => {
        setSent(false);
    }, [books, delivery, gift]);

    

    const patchBook = (bookEditData, id) => {
        setBooks(books => books.map((book) => {
                let resBook = book;
                if(book.id == id) {
                    resBook = {...book, ...bookEditData};
                    resBook.qty = Math.max(resBook.qty, 0);
                    if("type" in bookEditData
                        && bookEditData.type == BookType.Paper){
                        resBook.cover = CoverType.Soft;
                    }
                    else if("type" in bookEditData
                        && bookEditData.type == BookType.Ebook
                        &&"cover" in resBook) {
                        delete resBook.cover;
                    }
                }
                return resBook;
            })
        );
    };

    const patchDelivery = (deliveryEditData) => {
        setDelivery(delivery => {
            if('type' in deliveryEditData ){
                return deliveryEditData.type == DeliveryType.Pickup ? basePickupDelivery : baseCourierDelivery;
            }
            const resValue = {...delivery, ...deliveryEditData};
            return resValue;
        })
    };

    const patchGift = (giftEditData) => {
        setGift(gift => { return {...gift, ...giftEditData} });
    };

    const resetStates = () => {
        setBooks(initialBooks);
        setDelivery(basePickupDelivery);
        setGift(initialGift);
    } 

    const sentDelivery = () => {
        const resBooks = books.filter(book => book.qty > 0)
        if(resBooks.length > 0){
            setSent(true);
            setOrder({
                books: resBooks,
                delivery: delivery,
            })
            if(gift.isGift){
                setOrder(order => {return {...order, gift: gift}})
            }
        }
    } 

    const bookCount = books.reduce((x, y) => { return x + y.qty}, 0);

    //Ёмаё интерфейс как у самолёта получился, я не знаю как это поправить _/(-_-)\_
    return (<div className="book-order">
        <h1>BookOrder</h1>
        <div className="book-card__list">
            {books.map((x) => {
                return (<BookCard key={x.id} book={x} onChange={(bookEditData) => patchBook(bookEditData, x.id)}></BookCard>);
            })}
        </div>
        <div className="book-settings">
            <DeliveryOptions delivery={delivery} onChange={patchDelivery}></DeliveryOptions>
            <GiftSection isGift={gift.isGift} giftNote={gift.giftNote} onChange={patchGift}></GiftSection>
        </div>
        <div className="book-order__result">
            <div className="book-order__result-controll">
                <OrderSummary
                    booksCount={bookCount}
                    total={books.reduce((x, y) => x + computeBookPrice(y), 0) + (delivery.type == DeliveryType.Courier && delivery.giftWrap ? 100 : 0)}>
                </OrderSummary>
                <div className="book-order__buttons">
                    <button onClick={sentDelivery} disabled={bookCount == 0}>Оформить заказ</button>
                    <button onClick={resetStates}>Сбросить</button>
                </div>
            </div>
            
            <div className="book-order__sent-result">
                {
                    sent ?
                    (
                        <>
                            <span>(Заказ отправлен)</span>
                            <br></br>
                            <span>{JSON.stringify(order, null, )}</span>
                        </>
                    ) :
                    (<span>(Заказ не отправлен)</span>)
                }
            </div>
        </div>
        
    </div>);
}