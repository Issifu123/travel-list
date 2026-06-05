import Logo from "./components/logo";
import Form from "./components/form";
import PackingList from "./components/PackingList";
import Item from "./components/Item";
import Stats from "./components/stats";

function App() {
  return (
    <div className="App">
      <Logo />
      <Form />
      <PackingList />
      <Item />
      <Item />
      <Item />
      <Stats />
    </div>
  );
}

export default App;
