import Translate from "./components/Translate";

const App = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-blue-100 to-purple-200 p-5">
      <div className="w-full max-w-4xl">
        <Translate />
      </div>
    </div>
  );
};

export default App;
