import useFetch from "../hooks/useFetch";

function DogCard()
{
    const {data,loading,error,fetchData}=useFetch("https://dog.ceo/api/breeds/image/random")
    return(
        <div className="w-full max-w-[300px] flex flex-col items-center justify-center gap-4 p-7 bg-white/85 backdrop-blur-[10px] rounded-[20px] shadow-[0_10px_30px_rgba(20,80,50,0.08)] border border-white/60 transition-all duration-300 ease-in-out">
            <div className="text-3xl font-extrabold text-center mb-2 bg-gradient-to-br from-sky-700 to-green-700 bg-clip-text text-transparent">Dog Image Generator</div>
            <p className="text-slate-500 text-base mb-6">Click the Button to genrete </p>
            <button onClick={()=>fetchData()} className="w-full px-3 py-2 bg-gradient-to-br from-sky-500 to-emerald-500 text-white text-[1.1rem] font-semibold rounded-full shadow-[0_4px_15px_rgba(16,185,129,0.3)] cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(14,165,233,0.4)] active:translate-y-0">{data?"Generate Another Image":"Generate Image"}</button>
            {loading && <h2 className="text-[1.1rem] text-teal-600 mt-6 animate-pulse">Loading...</h2>}
            {error && <h2 className="text-base text-red mt-6 p-[0.8rem] bg-red-50 rounded-lg border border-red-100">{error}</h2>}
            <div className="joke-container">
           {data&&<>
           <img src={data.message} className="w-full h-48 object-cover"/>
           </>}
           </div>
         </div>
    )
}
export default DogCard;