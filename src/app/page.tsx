import Image from "next/image";

export default function HomePage() {
  return (
    <main className="p-6 text-center space-y-12">
      {/* Hero Section */}
      <section>
        <h1 className="mb-4 text-3xl font-bold">Welcome to BizWorld</h1>
        <Image 
          src="/bussines.jpg" 
          alt="Modern Office" 
          width={500} 
          height={300} 
          className="mx-auto rounded-xl shadow-lg"
        />
        <p className="mt-4">
          BizWorld ek modern business solutions platform hai jo companies ko growth aur success ke liye guide karta hai.
        </p>
      </section>

      {/* About Section */}
      <section id="about" className="p-6 bg-gray-100 rounded-xl shadow">
        <h2 className="mb-2 text-2xl font-bold">About Us</h2>
        <p>
          Hum businesses ke liye IT, marketing aur consultancy services provide karte hain. 
          Hamari team aapke business ko digital world me successful banane me madad karti hai.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="p-6 bg-gray-100 rounded-xl shadow">
        <h2 className="mb-2 text-2xl font-bold">Contact Us</h2>
        <p>Email: contact@bizworld.com</p>
        <p>Phone: +92 321 6543210</p>
      </section>
    </main>
  );
}
