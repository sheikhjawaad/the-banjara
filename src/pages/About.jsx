import AboutSection from "../components/AboutSection";
import aboutImage from "../assets/images/about-image.jpg";
import mission from "../assets/images/mission.jpg";
import vision from "../assets/images/vision.png";

export default function About() {
  return (
    <main className="pt-16 bg-black text-white">

      {/* TOP ABOUT SECTION */}
      {/* <AboutSection /> */}

      {/* ABOUT – TEXT LEFT | IMAGE RIGHT */}
      <section id="about-main" className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT TEXT */}
          <div>
<h1
  className="
    mb-6
    text-xl
    md:text-4xl
    font-bold
    tracking-wide
    text-white
  "
>
  More About Us
</h1>




    <div className="text-gray-300 leading-relaxed space-y-4">
  <p>
   The Banjara is a purpose-driven Indian brand founded with a
    singular mission to revive, preserve, and celebrate India’s rich craft
    heritage. Inspired by the spirit of wanderers who carry stories across
    lands, we bring together master artisans from all 29 states of India,
    forming a vibrant community dedicated to keeping centuries-old traditions
    alive.
  </p>

  <ul className="list-disc pl-5 space-y-3">
    <li>
      We work directly with rural craftsmen, women-led artisan clusters,
      indigenous tribes, and generational artisan families, ensuring every
      creation reflects authentic Indian craftsmanship.
    </li>
    <li>
      Each product is thoughtfully handcrafted with skill, care, and cultural
      depth  a true testament to India’s artistic legacy and timeless design
      sensibilities.
    </li>
    <li>
      At The Banjara, we believe handicrafts are more than products; they are
      living narratives of culture, history, and identity passed down through
      generations.
    </li>
    <li>
      Our platform bridges the gap between artisans and global audiences,
      proudly positioning Indian crafts on the world stage while aligning with
      the <em>Make in India</em>, <em>Vocal for Local</em>, and <em>Incredible
      India</em> initiatives.
    </li>
    <li>
      Every purchase supports fair wages, sustainable livelihoods, and the
      revival of disappearing art forms making our customers an active part
      of India’s cultural preservation movement.
    </li>
    <li>
      Through dedicated state chapters, we showcase the unique traditions,
      craftsmanship, and cultural stories of each Indian state, inviting the
      world to explore why India was once celebrated as the “Golden Bird.”
    </li>
  </ul>
</div>


          
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">
            <img
              src={aboutImage}
              alt="Indian artisans and craftsmanship"
              className="w-full h-[520px] object-cover rounded-2xl"
            />
            <div className="absolute inset-0 rounded-2xl bg-black/10" />
          </div>

        </div>
      </section>
      {/* PURPOSE – 6 CARDS */}
      <section className="max-w-7xl mx-auto px-6 py-24">
     <h1
  className="
    mb-6
    text-xl
    md:text-4xl
    font-bold text-center
    tracking-wide
    text-white
  "
>
  Our Purpose
</h1>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

          {[
            {
              title: "Preserve Indian Traditions",
              desc: "Safeguarding authentic handcrafted products that reflect India’s timeless craftsmanship.",
            },
            {
              title: "Empower Rural & Tribal Artisans",
              desc: "Providing fair opportunities, global exposure, and sustainable livelihoods.",
            },
            {
              title: "Promote Sustainable Craftsmanship",
              desc: "Supporting ethical, eco-conscious, slow-made handcrafted products.",
            },
            {
              title: "Make Indian Handicraft Global Luxury",
              desc: "Positioning Indian artistry as luxury, heritage, and identity worldwide.",
            },
            {
              title: "Bring India Into Every Home",
              desc: "Ensuring every home carries a piece of Indian history and culture.",
            },
            {
              title: "Celebrate India’s Diversity",
              desc: "Preserving the cultural and artistic tapestry of all 29 states.",
            },
            {
              title: "Made in India",
              desc: "100% Indian Origin, 100% Indian hands.",
            },
            {
              title: "Incredible India",
              desc: "Show-casing India's cultural diversity, reviving heritage through modern design.",
            },
            {
              title: "Atmanirbhar Bharat",
              desc: "Atmanirbhar Bharat is not isolation, but self strengthening where India innovates locally competes globally by empovering it's people.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-[#111] border border-white/10 rounded-2xl p-8 hover:border-white/20 transition"
            >
              <h3 className="text-xl font-medium mb-3">
                {item.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}

        </div>
      </section>
     {/* MISSION – TEXT LEFT | IMAGE RIGHT */}
<section className="max-w-7xl mx-auto px-6 py-24">
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

    {/* TEXT */}
    <div className="order-1 lg:order-1">
      <h1
        className="
          mb-6
          text-xl
          md:text-4xl
          font-bold 
          tracking-wide
          text-white
        "
      >
        Our Mission
      </h1>

      <ul className="text-gray-300 leading-relaxed space-y-4 list-disc pl-5">
        <p>
          The Banjara is a purpose-driven Indian brand dedicated to
          reviving, preserving, and celebrating the country’s rich craft heritage.
        </p>

        <li>
          Inspired by the spirit of wanderers, we bring together master artisans
          from all 29 states of India.
        </li>

        <li>
          We work closely with rural craftsmen, women-led artisan clusters,
          indigenous communities, and generational artisan families.
        </li>

        <li>
          Each product is thoughtfully handcrafted with skill, care, and cultural depth.
        </li>

        <li>
          Handicrafts are stories of culture, history, and identity passed down
          through generations.
        </li>

        <li>
          Our platform connects artisans with a global audience while supporting
          Make in India and Vocal for Local.
        </li>

        <li>
          Every purchase supports fair wages and the revival of disappearing art forms.
        </li>

        <li>
          Through state chapters, we showcase why India was once the Golden Bird.
        </li>
      </ul>
    </div>

    {/* IMAGE */}
    <div className="order-2 lg:order-2">
      <img
        src={mission}
        alt="Indian culture and heritage"
        className="w-full h-[520px] object-cover rounded-2xl"
      />
    </div>

  </div>
</section>
<section className="max-w-7xl mx-auto px-6 py-24">
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

    {/* TEXT */}
    <div className="order-1 lg:order-1">
      <h1
        className="
          mb-6
          text-xl
          md:text-4xl
          font-bold 
          tracking-wide
          text-white
        "
      >
        Our Vision
      </h1>

      <ul className="text-gray-300 leading-relaxed space-y-4 list-disc pl-5">
<p>
  Banjara envisions becoming a global ambassador of India’s rich
  cultural heritage by reviving, preserving, and reimagining traditional crafts
  for the modern world. Our vision is to empower local artisans and rural
  communities by creating sustainable livelihoods, while showcasing authentic
  Indian craftsmanship through thoughtfully designed products that blend
  tradition with contemporary lifestyles.
</p>

<li>
  Preserve India’s timeless traditions by keeping indigenous crafts, techniques,
  and cultural stories alive for future generations.
</li>

<li>
  Empower local artisans and vendors through fair trade practices, skill
  recognition, and consistent access to global markets.
</li>

<li>
  Adapt heritage crafts for modern living, making them relevant, functional, and
  desirable in today’s contemporary lifestyles.
</li>

<li>
  Contribute to India’s economic growth by strengthening grassroots supply chains
  and promoting “Made in India” craftsmanship on a global stage.
</li>

<li>
  Build a conscious and responsible brand that values authenticity,
  sustainability, ethical production, and cultural pride.
</li>

<li>
  At Banjara, every product is more than an object — it is a journey, a story,
  and a celebration of India’s diverse soul.
</li>

      </ul>
    </div>

    {/* IMAGE */}
    <div className="order-2 lg:order-2">
      <img
        src={vision}
        alt="Indian culture and heritage"
        className="w-full h-[520px] object-cover rounded-2xl"
      />
    </div>

  </div>
</section>




    </main>
  );
}
