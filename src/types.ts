export interface User {
  id: number
  name: string
  username: string
  email: string
  phone: string
  website: string
  address: {
    street: string
    suite: string
    city: string
    zipcode: string
  }
  company: {
    name: string
    catchPhrase: string
    bs: string
  }
}

export interface Todo {
  id: number
  userId: number
  title: string
  completed: boolean
}

export type StatusFilter = 'all' | 'completed' | 'uncompleted' | 'favorites'
