const data = [
  {
    title: "Wedding Requisites",
    items: [
      { name: "Banquet Halls", img: "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba" },
      { name: "Bridal Requisite", img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519" },
      { name: "Caterers", img: "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba" },
    ],
  },
  {
    title: "Beauty & Spa",
    items: [
      { name: "Beauty Parlours", img: "https://images.unsplash.com/photo-1515377905703-c4788e51af15" },
      { name: "Spa & Massages", img: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6" },
      { name: "Salons", img: "https://images.unsplash.com/photo-1515377905703-c4788e51af15" },
    ],
  },
  {
    title: "Repairs & Services",
    items: [
      { name: "AC Service", img: "https://images.unsplash.com/photo-1515377905703-c4788e51af15" },
      { name: "Car Service", img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70" },
      { name: "Bike Service", img: "https://images.unsplash.com/photo-1518655048521-f130df041f66" },
    ],
  },
  {
    title: "Daily Needs",
    items: [
      { name: "Movies", img: "https://images.unsplash.com/photo-1585647347483-22b66260dfff" },
      { name: "Grocery", img: "https://images.unsplash.com/photo-1542838132-92c53300491e" },
      { name: "Electricians", img: "https://images.unsplash.com/photo-1581090700227-1e37b190418e" },
    ],
  },
];

function App() {
  return (
    <div className="page">
      <div className="grid">
        {data.map((section, i) => (
          <div className="card" key={i}>
            <h3>{section.title}</h3>

            <div className="items">
              {section.items.map((item, j) => (
                <div className="item" key={j}>
                  <img src={item.img} alt={item.name} />
                  <p>{item.name}</p>
                </div>
              ))}
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
