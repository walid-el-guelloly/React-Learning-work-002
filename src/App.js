import "./App.css";
import NavbarCompo from "./navbarCompo";
import LeftComponent from "./leftComponent";
import ButtonComponent from "./buttonComponent";

function App() {
  return (
    <div className="App">
      <NavbarCompo />
      <div className="bodyy">
        <div className="left-sec">
          <div className="big-Border">
            <LeftComponent postName="Walid El guelloly" postBody="Web dev" />
            <LeftComponent postName="Ferdaouss Gueoual" postBody="Architecte" />
            <LeftComponent />
            <LeftComponent />
          </div>
        </div>
        <div className="right-sec">
          <ButtonComponent>
            <p className="text">News</p>
            <p>✅​✅​✅​✅​</p>
          </ButtonComponent>

          <ButtonComponent>
            <p className="text">Flower : </p>
            <img
              className="picture1"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKFIk8_1PDMZ7eWxcNyDJF1AtUtxbmC8PWSA&s"
              alt="img"
            ></img>
          </ButtonComponent>
          <ButtonComponent>
            <p className="text">Nice flower with emojis : </p>
            <p>🥀🥀🥀🥀🥀</p>
            <img
              className="picture2"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTixPSQALTivfG9okZeO4eWApBl4lhH9fY-xA&s"
              alt="img"
            ></img>
          </ButtonComponent>
        </div>
      </div>
    </div>
  );
}

export default App;
