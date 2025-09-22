//Components
import Hero from "./component/hero";
import Why from "./component/why";
import How from "./component/how";
import Footer from "./component/footer";
import Search from "./component/search";

const Home = () => {
  return (
    <>
      <Hero />
      <Search />
      <Why />
      <How />
      <Footer />
    </>
  );
};

export default Home;
