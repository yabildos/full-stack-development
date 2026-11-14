export type HelloProps = {
  name: string
  age?: number
  onMessage?: (message: string) => void
}

export type Address = {
  street: string
  city: string
}

export type DetailedPerson = {
  name: string
  email: string
  address?: Address
}
