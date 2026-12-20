import { DeliveryPoints } from "../Base/DeliveryPoints";
import { DeliveryType } from "../Base/DeliveryType";

export const DeliveryOptions = ({delivery, onChange}) => {
    const onChangeType =  (e) => onChange({type: e.target.value})
    const onChangePoint =  (e) => onChange({point: e.target.value})
    const onChangeAddress = (e) => onChange({address: e.target.value})
    const onChangeGiftWrap = (e) => onChange({giftWrap: e.target.checked})

    const { type, point, address, giftWrap } = delivery;

    return (
        <div className="book-order__delivery-options">
            <div className="input-labled-data">
                <label htmlFor="delivery-type">Как доставим:</label>
                <select id="delivery-type" value={type} onChange={onChangeType}>
                    <option value={DeliveryType.Pickup}>Самовывоз</option>
                    <option value={DeliveryType.Courier}>Курьером</option>
                </select>
            </div>
            {
                type == DeliveryType.Pickup ? (
                    <div className="input-labled-data" grid-column="2">
                        <label htmlFor="delivery-point">Откуда заберёте:</label>
                        <select id="delivery-point" value={point} onChange={onChangePoint}>
                            {
                                DeliveryPoints.map((point, index) => {
                                    return <option key={index} value={point}>{point}</option>
                                })
                            }
                        </select>
                    </div>
                ) :
                (
                    <>
                        <div className="input-labled-data" >
                            <label htmlFor="delivery-gift-point">С Подарочной упаковкой?</label>
                            <label className="toogle-switch">
                                <input id="delivery-gift-point" type="checkbox" checked={giftWrap} onChange={onChangeGiftWrap}/>
                                <span className="slider"></span>
                            </label>
                        </div>
                        <div className="input-labled-data" id="delivery-address">
                            <label htmlFor="delivery-address">Адресс доставки:</label>
                            <input id="delivery-address" value={address} onChange={onChangeAddress}/>
                        </div>
                    </>
                )
            }
        </div>
    );
}