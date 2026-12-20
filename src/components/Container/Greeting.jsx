
export const Greeting = ({name, isChanged}) => {
    return isChanged ? <span>Привет, у тебя поменялось имя, теперь ты <b>{name}</b></span> : <span>Привет, <b>{name}</b></span>
}