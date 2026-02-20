import useSWR from "swr";
import HarryPotter from "./components/HarryPotter.tsx";

export default function App() {

    const{data, error}=useSWR("https://potterapi-fedeperin.vercel.app/en/characters",
        (url)=>fetch(url).then(res=>res.json())
        // Using Harry Potter API for MP2
    )
    console.log(data);
    if(!data) return <h2>Loading</h2>
    // In case retrieving the data takes long
    if(error) return <h2>Not working</h2>
    // In case retrieving the data didn't work

    return (
        <HarryPotter data = {data}/>
        /* just {data} since the values are already ready to be used and
         * not in a specific array */
    )
}
