import { QuoteCategories } from "../Base/QuoteCategories";

export const CategorySelect = ({value, onChange}) => {
    return (
        <select value={value} onChange={(e) => onChange(e.target.value)}>
            <option value={QuoteCategories.Any} >Любая</option>
            <option value={QuoteCategories.Art} >Art</option>
            <option value={QuoteCategories.Courage}>Courage</option>
            <option value={QuoteCategories.Freedom}>Freedom</option>
            <option value={QuoteCategories.Happiness}>Happiness</option>
            <option value={QuoteCategories.Humor}>Humor</option>
            <option value={QuoteCategories.Lift}>Lift</option>
            <option value={QuoteCategories.Love}>Love</option>
            <option value={QuoteCategories.Wisdom}>Wisdom</option>
            <option value={QuoteCategories.Success}>Success</option>
        </select>
    );
}