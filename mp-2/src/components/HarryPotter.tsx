import type {Characters} from "../types/Characters.ts";
import styled from "styled-components";

const StyledDiv=styled.div<{house: string}>`
    background-color: ${(props)=>props.house==="Gryffindor"?"indianred":"seagreen"};
    /* If Gryffindor --> indianred
     *  if else --> seagreen */
    width: 50%;
    text-align: center;
    color: ivory;
    margin: 10px auto;
    border: 2px midnightblue solid;
    padding: 10px;
`

export default function HarryPotter(props: {data:Characters[]}) {

    return(
        <>
            {
                props.data.map((char, i) =>
                    <StyledDiv key = {i} house={char.hogwartsHouse}>
                        <h1>{char.fullName}</h1>
                        <h3>{"( " + char.nickname + " )"}</h3>

                        <h3>{"House: " + char.hogwartsHouse}</h3>
                        <br/>
                        <img src={char.image} alt={char.fullName}/>
                    </StyledDiv>
                )
            }
        </>
    );
}