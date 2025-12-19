import {useContext} from 'react';
import { GlobalContext } from '../context/GlobalState';
const Balance = ()=>{
    const {transactions} = useContext(GlobalContext);
    const amounts = transactions.map((transaction:any)=>transaction.amount);
    console.log(amounts);
    const total = amounts.reduce((acc:any,item:any)=>(acc+=item),0).toFixed(2);
    console.log(total);
    return (
        <div className = "container">
            <h4>Balance</h4>
            <h1>${total}</h1>
        </div>
    )
}
export default Balance;
