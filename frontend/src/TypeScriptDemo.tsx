import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import type { DetailedPerson, HelloProps } from './types'

const inferredMessage = 'TypeScript infers string here'
const inferredStudent = {
  id: 1,
  name: 'Lisa Smith',
  email: 'lisa.s@mail.com',
}
let email: string = ''
let age: number = 0
let isActive: boolean = false
let externalValue: unknown = undefined
const intentionallyUnsafe: any = 'Use any only when necessary'
const arrayOfNumbers: number[] = [1, 2, 3, 4]
const animals: Array<string> = ['Dog', 'Cat', 'Tiger']

type InputType = string | number
type Fuel = 'diesel' | 'gasoline' | 'electric'
type NumberOfGears = 5 | 6 | 7
type Car = {
  brand: string
  fuel: Fuel
  gears: NumberOfGears
}

const input: InputType = 'Hello'
const fuel: Fuel = 'electric'
const gears: NumberOfGears = 6
const car: Car = { brand: 'Tesla', fuel, gears }

function checkId(id: string | number): string {
  return typeof id === 'string' ? `String ID: ${id}` : `Number ID: ${id}`
}

function calcSum(x: number, y: number): number {
  return x + y
}

const sayHello = (name: string): void => console.log(`Hello ${name}`)

const optionalPerson: DetailedPerson = {
  name: 'John Johnson',
  email: 'j.j@mail.com',
}

void [inferredMessage, inferredStudent, email, age, isActive, externalValue,
  intentionallyUnsafe, typeof email, typeof age === 'string', arrayOfNumbers, animals,
  input, fuel, gears, car, checkId(1), calcSum(2, 3), sayHello('John'),
  optionalPerson.address?.street]

type Person = {
  firstName: string
  lastName: string
  email?: string
}

const person: Person = {
  firstName: 'John',
  lastName: 'Johnson',
  email: 'john.johnson@mail.com',
}

function Greeting({ name, age, onMessage }: HelloProps) {
  return (
    <p>
      Hello {name}{age === undefined ? '' : `, you are ${age} years old`}{' '}
      {onMessage && <button type="button" onClick={() => onMessage(`Hello ${name}`)}>Notify</button>}
    </p>
  )
}

function TypeScriptForm() {
  const [name, setName] = useState<string>('')

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    alert(`Hello ${name}`)
  }

  return (
    <form className="typescript-form" onSubmit={handleSubmit}>
      <label>
        Name
        <input value={name} onChange={handleChange} placeholder="Type your name" />
      </label>
      <button type="submit">Submit</button>
    </form>
  )
}

export default function TypeScriptDemo() {
  return <TypeScriptForm />
}
