import './Collection.css';

const Collection = () => {
  const categories = [
    {
      title: 'Summer Wear',
      img: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=600',
    },
    {
      title: 'Formal',
      img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=600',
    },
    {
      title: 'Accessories',
      img: 'https://images.unsplash.com/photo-1512101176959-c557f3516787?q=80&w=600',
    }
  ];

  return (
    <section className="collection" id="collection">
      {categories.map((item, i) => (
        <div key={i} className="collection-card">
          <div className="collection-img-container">
            <img src={item.img} alt={item.title} className="collection-img" />
            <div className="collection-overlay">
              <h3>{item.title}</h3>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Collection;