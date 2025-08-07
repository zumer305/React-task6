import {useState} from "react"
import "./LotteryGame.css"
import { genTicket,sum } from "./helper";
export default function LotteryGame()
{
    let [Ticket,setTicket]=useState(genTicket(3));
    let isWin=sum(Ticket)===15;
    let buyTicket=()=>{
        setTicket(genTicket(3));
    }
    return(
        <div>
            <p>Lottery Game</p>
            <div className="Ticket">
            <span>{Ticket[0]}</span>
                <span>{Ticket[1]}</span>
                    <span>{Ticket[2]}</span>
                    </div>
                    <br/>
                    <button onClick={buyTicket}> Buy Ticket</button>

                    <h3>{isWin&&"CONGRATS!!!!!!!!!!"}</h3>
        </div>
    );
}