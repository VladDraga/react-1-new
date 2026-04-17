import './App.css'

function App() {
  const myName = "Владислав";

  const imageUrl = "https://www.hollywoodreporter.com/wp-content/uploads/2012/12/img_logo_blue.jpg?w=1440&h=810&crop=1";
  const imageAlt = "Фото";

  const favoriteSite = {
    назва_сайту: "Google",
    url: "https://www.google.com/"
  };

  const number1 = 10;
  const number2 = 20;
  const sum = number1 + number2;

  const colors = ["Червоний", "Синій", "Зелений"];

  return (
    <div className="App">
      <h1>Привіт, мене звати {myName}!</h1>
      
      <p>Ласкаво просимо до нашого сайту!</p>

      <img 
        src={imageUrl} 
        alt={imageAlt} 
        style={{ width: "600px", borderRadius: "12px", margin: "20px 0" }}
      />

      <p>
        Мій улюблений сайт:{" "}
        <a 
          href={favoriteSite.url} 
          target="_blank" 
          rel="noopener noreferrer"
        >
          {favoriteSite.назва_сайту}
        </a>
      </p>

      <p>Сума чисел {number1} + {number2} = <strong>{sum}</strong></p>

      <h2>Мої улюблені кольори:</h2>
      <ul>
        {colors.map((color, index) => (
          <li key={index}>{color}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
