import { useState } from "react"
import { Greeting } from "./Greeting"
import { NameChangeButton } from "./NameChangeButton"

const nameList = [
    'Олег', 'Егор', 'Я', 'Александр', 'Михаил', 'Жгучий Перец'
]

export const Container = () => {
    const [name, setName] = useState(nameList[Math.floor(Math.random() * nameList.length)])
    const [isChanged, setChange] = useState(false)
    const onNameChange = () => {
        setName(nameList[Math.floor(Math.random() * nameList.length)])
        setChange(true);
    }

    return  <div className="container">
        <Greeting name={name} isChanged={isChanged}></Greeting>
        <NameChangeButton onNameChange={onNameChange}></NameChangeButton>
    </div>
}