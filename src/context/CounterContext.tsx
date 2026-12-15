import { createContext, useState } from "react"


export const counterContext = createContext<CounterType | null>(null)
type CounterType = {
    counter: number;
    increase: () => void;
}

export default function CounterContextProvider({children}:{children: React.ReactNode}) {
    const[counter,setcounter] = useState(0)
    function increase(){
        setcounter(counter+1)
    }
  return (
    <counterContext.Provider value={{counter,increase}}>
        {children}
        </counterContext.Provider>
  )
}
