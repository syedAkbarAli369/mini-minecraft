import { useStore } from "../hooks/useStore"



const Menu = () => {

  const saveWorld = useStore((state) => state.saveWorld)
  const resetWorld = useStore((state) => state.resetWorld)

  return (
    <div className="fixed top-0 text-xl text-white flex flex-row p-3">
      <button
        className="bg-purple-900 p-2 hover:bg-black rounded-xl"
        onClick={() => saveWorld()}
      >
        Save
      </button>
      <button
        className="fixed right-0 mr-3 bg-purple-900 hover:bg-black rounded-xl p-2"
        onClick={() => resetWorld()}
      >
        Reset
      </button>
    </div>
  )
}

export default Menu