import react, {createContext,useReducer} from 'react';
import AppReducer from './AppReducer';

const initialState = {
    transactions:[]
    
};

//create context
export const GlobalContext = createContext(initialState);

//create provider component
export const GlobalProvider = ({children}:any) =>{
    const [state,dispatch] = useReducer(AppReducer,initialState);

    //Actions would be defined here to manipulate state
    function deleteTransaction(id:number){
        dispatch({
            type:'DELETE_TRANSACTION',
            payload:id});
    }

    function addTransaction(transaction:any){
        dispatch({
            type:'ADD_TRANSACTION',
            payload:transaction});
    }

    return (<GlobalContext.Provider value = {{
            transactions: state.transactions,
            deleteTransaction,
            addTransaction
        }} >
            {children}
        </GlobalContext.Provider>
    );
}
export function GlobalState(){
    return(
        <div>Global State Component</div>
    );
}
