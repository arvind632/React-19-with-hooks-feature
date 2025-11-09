import { react, useState } from "react";



export default function State() {

    const [count, setCount] = useState(0);
    return (<div> <p> Show counter : {count}</p>
      <buttom onClick={()=>setCount(count+1)}>Increase Counter</buttom>
    </div>);
    


}
