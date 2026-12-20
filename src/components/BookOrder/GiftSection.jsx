
export const GiftSection = ({isGift, giftNote, onChange}) => {
    const onChangeIsGift = (e) => onChange({isGift: e.target.checked})
    const onChangeGiftNote = (e) => onChange({giftNote: e.target.value})

    return (
        <div className="book-order__gift-section">
            <div className="input-labled-data">
                <label htmlFor="gift-is_gift">Это подарок?</label>
                <label className="toogle-switch">
                    <input id="gift-is_gift" type="checkbox" checked={isGift} onChange={onChangeIsGift}/>
                    <span className="slider"></span>
                </label>
            </div>
            
            {
                isGift ? (
                    <div className="input-labled-data">
                        <label htmlFor="gift-gift_note">Что вы хотите передать: </label>
                        <input id="gift-gift_note" value={giftNote} onChange={onChangeGiftNote} />
                    </div>
                ) :
                (<></>)
            }
            
        </div>
    );
}