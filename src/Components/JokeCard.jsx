import useFetch from "../hooks/useFetch";
import "./jokecard.css";
function JokeCard()
{
    const {data,loading,error,fetchData}=useFetch("https://official-joke-api.appspot.com/random_joke");
    return(
        <div className="container">
      <div className="heading">Random Joke Generator</div>
      <p className="pargraph">Click the Button to genrete the Joke</p>
      <button onClick={()=>fetchData()} className="generateBtn">{data?"Generate Another Joke":"Generate Joke"}</button>
      {loading && <h2 className="loading-state">Loading...</h2>}
      {error && <h2 className="error-state" style={{ color: "red" }}>{error}</h2>}
      <div className="joke-container">
        {data&&<>
        <div className="jokesetup">{data.setup}</div>
        <div className="jokepuchline">{data.punchline}</div>
        </>}
      </div>

    </div>
    )
}
export default JokeCard;