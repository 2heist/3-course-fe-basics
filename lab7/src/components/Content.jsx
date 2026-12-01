import React from "react";
import Image from "./Image";

const IMG_SRC = "/img/image.png";
const IMG_ALT = "Фото міста Варшава";

class Content extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      cityColored: false,
      linkColored: false,
      images: [{ id: 1, width: 400 }],
      nextId: 2,
    };
  }

  toggleCity = () => {
    this.setState((s) => ({ cityColored: !s.cityColored }));
  };

  toggleLink = (e) => {
    this.setState((s) => ({ linkColored: !s.linkColored }));
  };

  addImage = () => {
    this.setState((s) => ({
      images: [...s.images, { id: s.nextId, width: 400 }],
      nextId: s.nextId + 1,
    }));
  };

  resizeLast = (factor) => {
    this.setState((s) => {
      if (s.images.length === 0) return null;
      const images = s.images.slice();
      const last = images.length - 1;
      images[last] = {
        ...images[last],
        width: Math.round(images[last].width * factor),
      };
      return { images };
    });
  };

  deleteLast = () => {
    this.setState((s) => ({ images: s.images.slice(0, -1) }));
  };

  render() {
    const { cityColored, linkColored, images } = this.state;

    const cityStyle = cityColored
      ? { backgroundColor: "yellow", color: "darkred" }
      : {};
    const linkStyle = linkColored
      ? { backgroundColor: "navy", color: "white" }
      : {};

    return (
      <div>
        <p>Дата народження: 20.12.2006 Місце народження: м.Київ</p>

        <p>
          Освіта: Гімназія №191 м.Київ
          <br />
          <span style={{ paddingLeft: "50px" }}>
            Національний технічний університет України «Київський
            політехнічний інститут імені Ігоря Сікорського»
          </span>
        </p>

        <p>Мої захоплення:</p>
        <ul>
          <li>Грати в баскетбол</li>
          <li>Перегляд фільмів та серіалів</li>
          <li>Читання сучасної літератури</li>
          <li>Подорожі та активний відпочинок</li>
        </ul>

        <p>Улюблені фільми:</p>
        <ol>
          <li>Втеча з Шоушенка</li>
          <li>З міркувань совісті</li>
          <li>Сам удома</li>
        </ol>

        <p id="city" style={cityStyle} onClick={this.toggleCity}>
          Варша́ва (пол. Warszawa), офіційно столичне місто Варшава — столиця
          Польщі з 1596, порт на річці Вісла, адміністративний центр
          Мазовецького воєводства. Місто є місцем розташування центральних
          органів влади Республіки Польща, іноземних місій, штаб-квартир
          значної кількості підприємств та громадських об'єднань, що працюють
          в Польщі.
        </p>

        <a
          id="cityLink"
          href="https://uk.wikipedia.org/wiki/%D0%92%D0%B0%D1%80%D1%88%D0%B0%D0%B2%D0%B0"
          target="_blank"
          rel="noreferrer"
          style={linkStyle}
          onClick={this.toggleLink}
        >
          {images.map((img) => (
            <Image key={img.id} src={IMG_SRC} alt={IMG_ALT} width={img.width} />
          ))}
        </a>

        <div className="buttons">
          <button onClick={this.addImage}>Додати</button>
          <button onClick={() => this.resizeLast(1.2)}>Збільшити</button>
          <button onClick={() => this.resizeLast(0.8)}>Зменшити</button>
          <button onClick={this.deleteLast}>Видалити</button>
        </div>
      </div>
    );
  }
}

export default Content;
