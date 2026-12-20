import './App.css'
import { BookOrder } from './components/BookOrder/BookOrder'
import { CardsControlled } from './components/Cards/CardsControlled'
import { CardsUncontrolled } from './components/Cards/CardsUncontrolled'
import { Container } from './components/Container/Container'
import { Header } from './components/Header'
import { Quotes } from './components/Quotes/Quotes'
import { Timer } from './components/Timer/Timer'

function App() {

  return (
    <>
      <Header></Header>
      <Container></Container>
      <BookOrder></BookOrder>
      <CardsControlled></CardsControlled>
      <CardsUncontrolled></CardsUncontrolled>
      <Timer></Timer>
      <Quotes></Quotes>
    </>
  )
}

export default App
