import { useEffect, useState } from "react"
import { QuoteCard } from "./QuoteCard";
import { CategorySelect } from "./CategorySelect";
import { QuoteCategories } from "../Base/QuoteCategories";

const RequestStatus = {
    Loading: "загрузка",
    Error: "ошибка",
    Complete: "готово",
}

export const Quotes = () => {
    const [quote, setQuote] = useState({});
    const [category, setCategory] = useState(QuoteCategories.Any);
    const [status, setStatus] = useState(RequestStatus.Loading);
    const [requestId, setRequestId] = useState(0);
    const [errorMessage, setErrorMessage] = useState("");
    const [regenerateId, setRegenerateId] = useState(0);

    useEffect(() => {
        setStatus(RequestStatus.Loading);
        const controller = new AbortController();

        let resultReqString;
        if(requestId == 0)
            resultReqString ="/api/quoteoftheday";
        else
            resultReqString = "/api/randomquotes" + (category != QuoteCategories.Any ? `?categories=${category}` : "");

        fetch(resultReqString, {signal: controller.signal})
            .then(async (response) => {
                if(response.ok)
                {
                    const jsonRes = await response.json()
                    setStatus(RequestStatus.Complete);
                    setQuote(jsonRes[0])
                }
                else{
                    setStatus(RequestStatus.Error)
                    setErrorMessage(`Ошибка от сервера получен ответ - ${response.status}`);
                }
            }).catch(reason => {
                if(reason.name === "AbortError")
                    return;
                setStatus(RequestStatus.Error);
                setErrorMessage(reason.message);
            });
        return () => {
            controller.abort();
        }
    }, [category, requestId, regenerateId])

    const onRandomGenerate = () => {
        setRequestId(requestId => requestId + 1);
        setCategory(QuoteCategories.Any);
    }

    let result = <></>;

    switch(status)
    {
        case RequestStatus.Complete:
            result = <QuoteCard quote={quote}></QuoteCard>
            break
        case RequestStatus.Loading:
            result = <span>Загрузка...</span>
            break
        case RequestStatus.Error:
            result = (
                <>
                    <span>{errorMessage}</span>
                    <button onClick={() => setRegenerateId(regenerateId => regenerateId + 1)}>Повторить</button>
                </>
            )
    }

    return (
        <div className="quotes">
            <div className="quotes__controls">
                <button onClick={onRandomGenerate}>Получить случайную цитату</button>
                <CategorySelect value={category} onChange={setCategory}></CategorySelect>
            </div>
            {result}
        </div>
        
    );
}