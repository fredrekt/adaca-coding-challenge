import Button from "./components/Button";
import Layout from "./components/Layout";

const App = () => {
  return (
    <Layout>
      <Button onClick={() => console.log("Button clicked")}>Click me</Button>
    </Layout>
  );
};

export default App;
