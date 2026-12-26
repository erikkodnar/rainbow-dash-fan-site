const IMAGES = [
  { src: '/images/rainbow-dash-1.png', caption: 'Rainbow Dash — artwork by EmeraldBlast63' },
  { src: '/images/rainbow-dash-2.jpg', caption: 'G3.5 Rainbow Dash — artwork by sparkytopia' },
  { src: '/images/rainbow-dash-3.jpg', caption: 'Chibi Rainbow Dash — artwork by YokoKinawa' },
]

export function Gallery() {
  return (
    <section className="gallery">
      <h2>Image Gallery</h2>
      <p>A little fan art to celebrate Rainbow Dash.</p>
      <div className="gallery-grid">
        {IMAGES.map((img, i) => (
          <div key={i} className="gallery-card">
            <img src={img.src} alt={img.caption} className="gallery-img" />
            <span className="gallery-caption">{img.caption}</span>
          </div>
        ))}
      </div>
      <p className="gallery-note">Fan art by EmeraldBlast63, sparkytopia, and YokoKinawa. Used for fan purposes.</p>
    </section>
  )
}
