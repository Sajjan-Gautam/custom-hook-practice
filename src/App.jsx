import JokeCard from "./Components/JokeCard";
import DogCard from "./Components/DogCard";
import UserCard from "./Components/UserCard";
function App()
{
  return (
    <div className="min-h-screen w-full flex items-center justify-center">
      <div className="flex gap-4 items-center">
        <JokeCard/>
      <DogCard/>
      <UserCard/>
      </div>
    </div>
  )
}
export default App;